
package com.borrowbox.controller;

import com.borrowbox.dto.ListingRequest;
import com.borrowbox.dto.ListingResponse;
import com.borrowbox.entity.Listing;
import com.borrowbox.service.ListingService;

import jakarta.validation.Valid;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/listings")
public class ListingController {

    private final ListingService listingService;

    public ListingController(ListingService listingService) {
        this.listingService = listingService;
    }

    @PostMapping
    public ResponseEntity<ListingResponse> createListing(
            @Valid @RequestBody ListingRequest request,
            Authentication authentication) {

        ListingResponse response = listingService.createListing(
                request,
                authentication.getName()
        );

        return ResponseEntity
                .status(HttpStatus.CREATED)
                .body(response);
    }

    @GetMapping
    public ResponseEntity<List<ListingResponse>> getAllListings() {
        return ResponseEntity.ok(
                listingService.getAllAvailableListings()
        );
    }
    @GetMapping("/{id}")
    public ResponseEntity<ListingResponse> getListingById(
            @PathVariable Long id) {

        return ResponseEntity.ok(
                listingService.getListingById(id)
        );
    }

    @GetMapping("/my")
    public ResponseEntity<List<ListingResponse>> getMyListings(
            Authentication authentication) {

        return ResponseEntity.ok(
                listingService.getMyListings(authentication.getName())
        );
    }

    @GetMapping("/search")
    public ResponseEntity<List<ListingResponse>> searchListings(
            @RequestParam(required = false) String keyword,
            @RequestParam(required = false) String category,
            @RequestParam(required = false)
            Listing.ListingType listingType) {

        return ResponseEntity.ok(
                listingService.searchListings(
                        keyword,
                        category,
                        listingType
                )
        );
    }
    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteListing(
            @PathVariable Long id,
            Authentication authentication) {

        listingService.deleteListing(id, authentication.getName());

        return ResponseEntity.noContent().build();
    }
}
