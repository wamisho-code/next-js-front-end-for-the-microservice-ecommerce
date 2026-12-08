import { PostProductData } from "@/app/_dtos/PostProductDto";
import { ProductDto } from "@/app/_dtos/ProductDto";
import { UpdateProductDetailsDto } from "@/app/_dtos/UpdateProductDetails";
import { productBaseApi } from "@/app/_store/baseApis/productBaseApi";

export const productApi = productBaseApi.injectEndpoints({
    overrideExisting: true,
    endpoints: (builder) => ({
        postProduct: builder.mutation<void, PostProductData>({
            query: (postProductData) => ({
                url: "/post",
                method: "POST",
                body: postProductData,
            }),
            invalidatesTags: ["Product"],
        }),

        updateProductDetails: builder.mutation<void, { id: string; data: UpdateProductDetailsDto }>({
            query: ({ id, data }) => ({
                url: `/update-details/${id}`,
                method: "POST",
                body: data,
            }),
            invalidatesTags: ["Product"],
        }),

        getProducts: builder.query<ProductDto[], void>({
            query: () => "/fetch-all",
            providesTags: ["Product"],
            keepUnusedDataFor: 300,
        }),

        getSpecificProduct: builder.query<ProductDto, string>({
            query: (id) => `/get/${id}`,
            providesTags: ["Product"],
            keepUnusedDataFor: 300,

        }),

        getMyProducts: builder.query<ProductDto[], void>({
            query: () => `/get-my-products`,
            providesTags: ["Product"],
            keepUnusedDataFor: 300,

        }),

        deleteMyProduct: builder.mutation<boolean, string>({
            query: (id) => ({
                url: `/delete/${id}`,
                method: "DELETE",
            }),
            invalidatesTags: ["Product"],
        }),

        activateProduct: builder.mutation<void, string>({
            query: (id) => ({
                url: `/activate/${id}`,
                method: "POST",
            }),
            invalidatesTags: ["Product"],
        }),

        deactivateProduct: builder.mutation<void, string>({
            query: (id) => ({
                url: `/deactivate/${id}`,
                method: "POST",
            }),
            invalidatesTags: ["Product"],
        }),
    }),
});

export const {
    usePostProductMutation,
    useUpdateProductDetailsMutation,
    useGetProductsQuery,
    useGetSpecificProductQuery,
    useGetMyProductsQuery,
    useDeleteMyProductMutation,
    useActivateProductMutation,
    useDeactivateProductMutation,
} = productApi;