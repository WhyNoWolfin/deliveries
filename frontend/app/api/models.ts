import axios from "axios";

const models = async (req, res) => {
    axios.post('http://localhost:7000/api/models', brand, platform)
    .then(function (response) {
        // handle success
    console.log(response);
    })
    .catch(function (error) {
        // handle error
        console.log(error);
    })
    .finally(function () {
        // always executed
    });
}