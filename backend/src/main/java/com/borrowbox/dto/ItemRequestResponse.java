
package com.borrowbox.dto;

import com.borrowbox.entity.ItemRequest;
import java.time.LocalDateTime;

public class ItemRequestResponse {

    private Long id;
    private Long listingId;
    private String listingTitle;
    private Long requesterId;
    private String requesterName;
    private String requestType;
    private String status;
    private LocalDateTime createdAt;

    public ItemRequestResponse(ItemRequest request) {
        this.id = request.getId();
        this.listingId = request.getListing().getId();
        this.listingTitle = request.getListing().getTitle();
        this.requesterId = request.getRequester().getId();
        this.requesterName = request.getRequester().getFullName();
        this.requestType = request.getRequestType().name();
        this.status = request.getStatus().name();
        this.createdAt = request.getCreatedAt();
    }

    public Long getId() {
        return id;
    }

    public Long getListingId() {
        return listingId;
    }

    public String getListingTitle() {
        return listingTitle;
    }

    public Long getRequesterId() {
        return requesterId;
    }

    public String getRequesterName() {
        return requesterName;
    }

    public String getRequestType() {
        return requestType;
    }

    public String getStatus() {
        return status;
    }

    public LocalDateTime getCreatedAt() {
        return createdAt;
    }
}
