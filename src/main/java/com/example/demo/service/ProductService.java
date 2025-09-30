package com.example.demo.service;


import com.example.demo.apiResponse.ApiResponse;
import com.example.demo.model.Product;
import com.example.demo.repository.ProductRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.core.parameters.P;
import org.springframework.stereotype.Service;
import org.springframework.web.bind.annotation.PathVariable;

import java.time.LocalDateTime;
import java.util.List;
import java.util.Optional;

@Service
public class ProductService {
    private final ProductRepository productRepository;
    @Autowired
    public ProductService(ProductRepository productRepository){
        this.productRepository = productRepository;
    }

    //    get all product
    public ApiResponse<List<Product>> getAllProducts(){
        List<Product> products = productRepository.findAll();
        return new ApiResponse<>(
                true,
                "Get product successfully",
                products
        );
    }

    //    get product by id
    public ApiResponse<Product> getProductById(Long id){
        Optional<Product> product = productRepository.findById(id);
        if(product.isPresent()){
            return  new ApiResponse<>(
                    true,
                    "Product found",
                    product.get()
            );
        }else {
            return new ApiResponse<>(
                    true,
                    "Product not found",
                    null
            );
        }
    }

    //    create product
    public ApiResponse<Product> createProduct(Product product){
        Product created = productRepository.save(product);
        return new ApiResponse<>(
                true,
                "Product Created success",
                created
        );
    }

    //    update product
    public ApiResponse<Product> updateProduct(Long id, Product updatedProduct) {
        Optional<Product> existingProduct = productRepository.findById(id);
        if(existingProduct.isPresent()) {
            Product product = existingProduct.get();
            product.setName(updatedProduct.getName());
            product.setImage1(updatedProduct.getImage1());
            product.setImage2(updatedProduct.getImage2());
            product.setImage3(updatedProduct.getImage3());
            product.setImage4(updatedProduct.getImage4());
            product.setImage5(updatedProduct.getImage5());
            product.setImage6(updatedProduct.getImage6());
            product.setPrice(updatedProduct.getPrice());
            product.setDescription(updatedProduct.getDescription());
            product.setCategory(updatedProduct.getCategory());
            product.setUpdatedAt(LocalDateTime.now()); // update timestamp

            productRepository.save(product);
            return new ApiResponse<>(
                    true,
                    "Product updated successfully",
                    product
            );

        } else {
            return new ApiResponse<>(
                    false,
                    "Product not found",
                    null
            );
        }
    }



    //    delete product
    public ApiResponse<Void> deleteProduct(Long id){
        if(productRepository.existsById(id)){
            productRepository.deleteById(id);
            return new ApiResponse<>(
                    true,
                    "Product deleted successfully",
                    null
            );
        }
        else {
            return new ApiResponse<>(
                    false,
                    "Product not found",
                    null
            );
        }
    }

}
