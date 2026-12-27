
package com.borrowbox.repository;

import com.borrowbox.entity.Listing;
import com.borrowbox.entity.User;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import java.util.List;

public interface ListingRepository extends JpaRepository<Listing, Long> {

    List<Listing> findByAvailableTrueAndDeletedFalse();

    List<Listing> findByOwnerAndDeletedFalse(User owner);

    List<Listing> findByCategoryIgnoreCase(String category);

    List<Listing> findByListingType(Listing.ListingType listingType);

    @Query("""
        SELECT l FROM Listing l
        WHERE l.available = true
        AND l.deleted = false
        AND (:keyword = '' OR
             LOWER(l.title) LIKE LOWER(CONCAT('%', :keyword, '%')))
        AND (:category = '' OR
             LOWER(l.category) = LOWER(:category))
        AND (:listingType IS NULL OR
             l.listingType = :listingType)
        """)
    List<Listing> searchListings(
            @Param("keyword") String keyword,
            @Param("category") String category,
            @Param("listingType") Listing.ListingType listingType
    );
}
