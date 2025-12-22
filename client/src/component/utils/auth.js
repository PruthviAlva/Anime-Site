export const isAuthenticated = () => {
    //!! converts the result to a boolean
    return !!localStorage.getItem("token");
}