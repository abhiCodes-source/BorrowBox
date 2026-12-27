
package com.borrowbox.dto;

import com.borrowbox.entity.Listing;

import java.math.BigDecimal;
import java.time.LocalDateTime;

public class ListingResponse {

    private Long id;
    private String title;
    private String description;
    private String category;
    private Listing.ListingType listingType;
    private BigDecimal price;
    private String imageUrl;
    private boolean available;
    private Long ownerId;
    private String ownerName;
    private LocalDateTime createdAt;

    public ListingResponse(Listing listing) {
        this.id = listing.getId();
        this.title = listing.getTitle();
        this.description = listing.getDescription();
        this.category = listing.getCategory();
        this.listingType = listing.getListingType();
        this.price = listing.getPrice();
        this.imageUrl = listing.getImageUrl();
        this.available = listing.isAvailable();
        this.ownerId = listing.getOwner().getId();
        this.ownerName = listing.getOwner().getFullName();
        this.createdAt = listing.getCreatedAt();
    }

    public Long getId() { return id; }
    public String getTitle() { return title; }
    public String getDescription() { return description; }
    public String getCategory() { return category; }
    public Listing.ListingType getListingType() { return listingType; }
    public BigDecimal getPrice() { return price; }
    public boolean isAvailable() { return available; }
    public Long getOwnerId() { return ownerId; }
    public String getOwnerName() { return ownerName; }
    public LocalDateTime getCreatedAt() { return createdAt; }
    public String getImageUrl() { return imageUrl; }
}
