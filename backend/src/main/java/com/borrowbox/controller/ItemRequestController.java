
package com.borrowbox.controller;

import com.borrowbox.dto.ItemRequestResponse;
import com.borrowbox.entity.ItemRequest;
import com.borrowbox.service.ItemRequestService;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/requests")
public class ItemRequestController {

    private final ItemRequestService requestService;

    public ItemRequestController(ItemRequestService requestService) {
        this.requestService = requestService;
    }

    @PostMapping("/borrow/{listingId}")
    public ResponseEntity<ItemRequestResponse> borrowItem(
            @PathVariable Long listingId,
            Authentication authentication) {

        ItemRequestResponse response = requestService.createRequest(
                listingId,
                authentication.getName(),
                ItemRequest.RequestType.BORROW
        );

        return ResponseEntity.status(HttpStatus.CREATED).body(response);
    }
    @PostMapping("/rent/{listingId}")
    public ResponseEntity<ItemRequestResponse> rentItem(
          @PathVariable Long listingId,
         Authentication authentication) {

     ItemRequestResponse response = requestService.createRequest(
             listingId,
                    authentication.getName(),
                    ItemRequest.RequestType.RENT
     );

     return ResponseEntity.status(HttpStatus.CREATED).body(response);
    }

    @PostMapping("/purchase/{listingId}")
    public ResponseEntity<ItemRequestResponse> purchaseItem(
            @PathVariable Long listingId,
            Authentication authentication) {

        ItemRequestResponse response = requestService.createRequest(
                listingId,
                authentication.getName(),
                ItemRequest.RequestType.PURCHASE
        );

        return ResponseEntity.status(HttpStatus.CREATED).body(response);
    }

    @GetMapping("/my")
    public ResponseEntity<List<ItemRequestResponse>> getMyRequests(
            Authentication authentication) {

        return ResponseEntity.ok(
                requestService.getMyRequests(authentication.getName())
        );
    }

    @GetMapping("/received")
    public ResponseEntity<List<ItemRequestResponse>> getReceivedRequests(
            Authentication authentication) {

        return ResponseEntity.ok(
                requestService.getReceivedRequests(authentication.getName())
        );
    }

    @PatchMapping("/{requestId}/status")
    public ResponseEntity<ItemRequestResponse> updateStatus(
            @PathVariable Long requestId,
            @RequestParam ItemRequest.RequestStatus status,
            Authentication authentication) {

        return ResponseEntity.ok(
                requestService.updateStatus(
                        requestId,
                        authentication.getName(),
                        status
                )
        );
    }
}
