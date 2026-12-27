
package com.borrowbox.service;

import com.borrowbox.dto.ItemRequestResponse;
import com.borrowbox.entity.ItemRequest;
import com.borrowbox.entity.Listing;
import com.borrowbox.entity.User;
import com.borrowbox.repository.ItemRequestRepository;
import com.borrowbox.repository.ListingRepository;
import com.borrowbox.repository.UserRepository;

import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.web.server.ResponseStatusException;

import java.util.List;

@Service
public class ItemRequestService {

    private final ItemRequestRepository requestRepository;
    private final ListingRepository listingRepository;
    private final UserRepository userRepository;

    public ItemRequestService(
            ItemRequestRepository requestRepository,
            ListingRepository listingRepository,
            UserRepository userRepository) {

        this.requestRepository = requestRepository;
        this.listingRepository = listingRepository;
        this.userRepository = userRepository;
    }

    public ItemRequestResponse createRequest(
            Long listingId,
            String email,
            ItemRequest.RequestType requestType) {

        User requester = userRepository.findByEmail(email)
                .orElseThrow(() -> new ResponseStatusException(
                        HttpStatus.NOT_FOUND, "User not found"));

        Listing listing = listingRepository.findById(listingId)
                .orElseThrow(() -> new ResponseStatusException(
                        HttpStatus.NOT_FOUND, "Listing not found"));

        if (!listing.isAvailable()) {
            throw new ResponseStatusException(
                    HttpStatus.BAD_REQUEST, "Listing is unavailable");
        }

        if (listing.getOwner().getId().equals(requester.getId())) {
            throw new ResponseStatusException(
                    HttpStatus.BAD_REQUEST,
                    "You cannot request your own listing");
        }

        if (requestType == ItemRequest.RequestType.BORROW
               && listing.getListingType() != Listing.ListingType.FREE_LOAN) {
           throw new ResponseStatusException(
                 HttpStatus.BAD_REQUEST,
                  "This item is not available for borrowing");
        }

        if (requestType == ItemRequest.RequestType.RENT
              && listing.getListingType() != Listing.ListingType.RENT) {
          throw new ResponseStatusException(
                 HttpStatus.BAD_REQUEST,
                 "This item is not available for rent");
        }

        if (requestType == ItemRequest.RequestType.PURCHASE
                && listing.getListingType() != Listing.ListingType.SALE) {
            throw new ResponseStatusException(
                    HttpStatus.BAD_REQUEST,
                    "Only sale listings can be purchased");
        }

        if (requestRepository.existsByListingAndRequesterAndStatus(
                listing, requester, ItemRequest.RequestStatus.PENDING)) {
            throw new ResponseStatusException(
                    HttpStatus.CONFLICT,
                    "You already have a pending request for this item");
        }

        ItemRequest request = new ItemRequest();
        request.setListing(listing);
        request.setRequester(requester);
        request.setRequestType(requestType);

        ItemRequest saved = requestRepository.save(request);

        return new ItemRequestResponse(saved);
    }

    public List<ItemRequestResponse> getMyRequests(String email) {

        User user = userRepository.findByEmail(email)
                .orElseThrow(() -> new ResponseStatusException(
                        HttpStatus.NOT_FOUND, "User not found"));

        return requestRepository.findByRequester(user)
                .stream()
                .map(ItemRequestResponse::new)
                .toList();
    }

    public List<ItemRequestResponse> getReceivedRequests(String email) {

        User owner = userRepository.findByEmail(email)
                .orElseThrow(() -> new ResponseStatusException(
                        HttpStatus.NOT_FOUND, "User not found"));

        return requestRepository.findByListing_Owner(owner)
                .stream()
                .map(ItemRequestResponse::new)
                .toList();
    }

    public ItemRequestResponse updateStatus(
            Long requestId,
            String email,
            ItemRequest.RequestStatus newStatus) {

        ItemRequest request = requestRepository.findById(requestId)
                .orElseThrow(() -> new ResponseStatusException(
                        HttpStatus.NOT_FOUND, "Request not found"));

        if (!request.getListing().getOwner().getEmail().equals(email)) {
            throw new ResponseStatusException(
                    HttpStatus.FORBIDDEN,
                    "Only the listing owner can update this request");
        }

        if (request.getStatus() != ItemRequest.RequestStatus.PENDING) {
            throw new ResponseStatusException(
                    HttpStatus.BAD_REQUEST,
                    "Only pending requests can be updated");
        }

        if (newStatus != ItemRequest.RequestStatus.APPROVED
                && newStatus != ItemRequest.RequestStatus.REJECTED) {
            throw new ResponseStatusException(
                    HttpStatus.BAD_REQUEST,
                    "Status must be APPROVED or REJECTED");
        }

        request.setStatus(newStatus);

        if (newStatus == ItemRequest.RequestStatus.APPROVED
                && request.getRequestType() == ItemRequest.RequestType.PURCHASE) {

            Listing listing = request.getListing();
            listing.setAvailable(false);
            listingRepository.save(listing);
        }

        ItemRequest saved = requestRepository.save(request);

        return new ItemRequestResponse(saved);
    }
}
