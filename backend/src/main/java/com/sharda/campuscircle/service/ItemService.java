package com.sharda.campuscircle.service;

import java.util.List;
import java.util.Optional;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.sharda.campuscircle.entity.Item;
import com.sharda.campuscircle.repository.ItemRepository;

@Service
public class ItemService {

    @Autowired
    private ItemRepository itemRepository;

    // Add Item
    public Item saveItem(Item item) {
        return itemRepository.save(item);
    }

    // Get All Items
    public List<Item> getAllItems() {
        return itemRepository.findAll();
    }

    // Get Item by ID
    public Optional<Item> getItemById(Long id) {
        return itemRepository.findById(id);
    }

    // Update Item
    public Item updateItem(Long id, Item updatedItem) {

        return itemRepository.findById(id)
                .map(item -> {

                    item.setName(updatedItem.getName());
                    item.setPrice(updatedItem.getPrice());
                    item.setCategory(updatedItem.getCategory());
                    item.setCondition(updatedItem.getCondition());
                    item.setDescription(updatedItem.getDescription());
                    item.setContact(updatedItem.getContact());
                    item.setLocation(updatedItem.getLocation());
                    item.setAvailableDate(updatedItem.getAvailableDate());
                    item.setDonation(updatedItem.isDonation());
                    item.setImageUrl(updatedItem.getImageUrl());
                    item.setOwner(updatedItem.getOwner());

                    return itemRepository.save(item);

                }).orElseThrow(() -> new RuntimeException("Item not found"));
    }

    // Delete Item
    public void deleteItem(Long id) {
        itemRepository.deleteById(id);
    }

}