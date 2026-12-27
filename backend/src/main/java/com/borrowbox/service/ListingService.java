package com.borrowbox.service;

import com.borrowbox.dto.ListingRequest;
import com.borrowbox.dto.ListingResponse;
import com.borrowbox.entity.Listing;
import com.borrowbox.entity.User;
import com.borrowbox.repository.ListingRepository;
import com.borrowbox.repository.UserRepository;

import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.web.server.ResponseStatusException;

import java.math.BigDecimal;
import java.util.List;

@Service
public class ListingService {

    private final ListingRepository listingRepository;
    private final UserRepository userRepository;

    public ListingService(
            ListingRepository listingRepository,
            UserRepository userRepository) {
        this.listingRepository = listingRepository;
        this.userRepository = userRepository;
    }

    public ListingResponse createListing(
            ListingRequest request, String email) {

        User owner = userRepository.findByEmail(email)
                .orElseThrow(() -> new ResponseStatusException(
                        HttpStatus.NOT_FOUND, "User not found"));

        Listing.ListingType type = request.getListingType();
        BigDecimal price = request.getPrice();

        if (type == Listing.ListingType.FREE_LOAN) {
            if (price != null && price.compareTo(BigDecimal.ZERO) != 0) {
                throw new ResponseStatusException(
                        HttpStatus.BAD_REQUEST,
                        "Free loan items cannot have a price");
            }
            price = BigDecimal.ZERO;
        } else {
            if (price == null || price.compareTo(BigDecimal.ZERO) <= 0) {
                throw new ResponseStatusException(
                        HttpStatus.BAD_REQUEST,
                        "Rent and sale items must have a price greater than zero");
            }
        }

        Listing listing = new Listing();
        listing.setTitle(request.getTitle().trim());
        listing.setDescription(request.getDescription().trim());
        listing.setCategory(request.getCategory().trim());
        listing.setListingType(type);
        listing.setPrice(price);
        listing.setImageUrl(request.getImageUrl());
        listing.setOwner(owner);

        Listing savedListing = listingRepository.save(listing);

        return new ListingResponse(savedListing);
    }

    public List<ListingResponse> getAllAvailableListings() {
        return listingRepository.findByAvailableTrueAndDeletedFalse()
                .stream()
                .map(ListingResponse::new)
                .toList();
    }
    public ListingResponse getListingById(Long listingId) {

        Listing listing = listingRepository.findById(listingId)
                .filter(item -> item.isAvailable() && !item.isDeleted())
                .orElseThrow(() -> new ResponseStatusException(
                        HttpStatus.NOT_FOUND,
                        "Listing not found"
                ));

        return new ListingResponse(listing);
    }

    public List<ListingResponse> getMyListings(String email) {
        User owner = userRepository.findByEmail(email)
                .orElseThrow(() -> new ResponseStatusException(
                        HttpStatus.NOT_FOUND, "User not found"));

        return listingRepository.findByOwnerAndDeletedFalse(owner)
                .stream()
                .map(ListingResponse::new)
                .toList();
    }

    public List<ListingResponse> searchListings(
            String keyword,
            String category,
            Listing.ListingType listingType) {

        return listingRepository.searchListings(
                        keyword == null ? "" : keyword.trim(),
                        category == null ? "" : category.trim(),
                        listingType)
                .stream()
                .map(ListingResponse::new)
                .toList();
    }
    public void deleteListing(Long listingId, String email) {

        Listing listing = listingRepository.findById(listingId)
                .orElseThrow(() -> new ResponseStatusException(
                        HttpStatus.NOT_FOUND,
                        "Listing not found"
                ));
    
        if (!listing.getOwner().getEmail().equals(email)) {
            throw new ResponseStatusException(
                    HttpStatus.FORBIDDEN,
                    "You are not allowed to delete this listing"
            );
        }

        listing.setDeleted(true);
        listing.setAvailable(false);

        listingRepository.save(listing);
    }
}