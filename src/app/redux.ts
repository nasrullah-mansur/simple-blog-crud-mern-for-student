
// Store;
export const store = configureStore({
    reducer: {
        [baseApi.reducerPath]: baseApi.reducer,
        seo: seoReducer,
        student: studentReducer,
        sidebarMenu: menuReducer
    },
    middleware: (getDefaultMiddleware) => getDefaultMiddleware().concat(baseApi.middleware),
})

setupListeners(store.dispatch);

// Infer the `RootState`,  `AppDispatch`, and `AppStore` types from the store itself
export type RootState = ReturnType<typeof store.getState>
// Inferred type: {posts: PostsState, comments: CommentsState, users: UsersState}
export type AppDispatch = typeof store.dispatch
export type AppStore = typeof store


// Base Api;
export const baseApi = createApi({
    reducerPath: "baseApi",
    baseQuery: axiosBaseQuery(),
    // baseQuery: fetchBaseQuery({
    //     baseUrl: envVars.VITE_BACKEND_URL,
    //     credentials: "include",
    // }),
    tagTypes,
    endpoints: () => ({})
});


// axios;
const axiosBaseQuery =
    (): BaseQueryFn<
        {
            url: string;
            method?: AxiosRequestConfig["method"];
            data?: AxiosRequestConfig["data"];
            params?: AxiosRequestConfig["params"];
            headers?: AxiosRequestConfig["headers"];
        },
        unknown,
        unknown
    > =>
        async ({ url, method, data, params, headers }) => {
            try {
                const result = await axiosInstance({
                    url: url,
                    method,
                    data,
                    params,
                    headers,
                    withCredentials: true,
                });
                return { data: result.data };
            } catch (axiosError) {
                const err = axiosError as AxiosError;

                if (err.response?.data) {

                    const message = (err.response?.data as any)?.message;

                    if (message === "Invalid or expired access token" || message === "User does not exist") {
                        window.location.href = "/";
                    }

                    toast.error(((err.response?.data as any)?.message))
                }

                return {
                    error: {
                        status: err.response?.status,
                        data: err.response?.data || err.message,
                    },
                };
            }
        };

export default axiosBaseQuery;
