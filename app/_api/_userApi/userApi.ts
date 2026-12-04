import { UserProfile } from "@/app/_dtos/UserProfile";
import { userBaseApi } from "@/app/_store/baseApis/userBaseApi";
import { file } from "zod";
import { ur } from "zod/locales";

export const userApi =userBaseApi.injectEndpoints({
    endpoints:(builder)=>({
        fetchProfile:builder.query<UserProfile,string>({
            query:(id)=>({
                url:`/profile/${id}`,
                method:"GET"
            }),
            providesTags:["User"],
        }),
        // uploadProfilePicture:(builder).mutation<void,File>({
        //     query: (file) => {
        //         const formData = new FormData();
        //         formData.append("file", file);
        //         return { url: "/api/user/upload/profile-picture", method: "PUT", body: formData };
        //         },
        //     invalidatesTags: ["User"],

        // })

    })

})
export const{
    useFetchProfileQuery
}=userApi;