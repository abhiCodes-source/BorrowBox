
package com.borrowbox.repository;

import com.borrowbox.entity.ItemRequest;
import com.borrowbox.entity.User;
import com.borrowbox.entity.Listing;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface ItemRequestRepository
        extends JpaRepository<ItemRequest, Long> {

    List<ItemRequest> findByRequester(User requester);

    List<ItemRequest> findByListing_Owner(User owner);

    boolean existsByListingAndRequesterAndStatus(
            Listing listing,
            User requester,
            ItemRequest.RequestStatus status
    );
}
