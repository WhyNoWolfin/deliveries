import axios from "axios";

const brands = async (req, res) => {
    const arrBrands = axios.get('http://localhost:7000/api/brands')
    .then(function (response) {
        return response
        console.log(response);
    })
    .catch(function (error) {

        console.log(error);
    })
    .finally(function () {
        // always executed
    });
}