import axios from 'axios';

//axios.create() creates a custom Axios instance and accepts a configuration object
export default axios.create({
    //baseURL sets a default base URL for all API requests made using this instance
    baseURL: 'https://api.jikan.moe/v4'
});