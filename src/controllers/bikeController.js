import Bike from "../models/Bike.js"

class BikeController {
    async CreateBike(req, res) {
        try {
            const { model, pricePerHour, images, status, userId, category } = req.body
            const newBike = await Bike.create({
                model, pricePerHour, images, status, userId, category
            })
            res.status(200).json(newBike)
        } catch (err) {
            res.status(500).json("Ошибка при добавлении велосипеда: " + err)
        }



    }

    async UpdateBike(req, res) {
        try {
            const { id } = req.params
            const { model, pricePerHour, images, status, userId, category } = req.body;
            const bike = await Bike.findByIdAndUpdate(id, { model, pricePerHour, images, status, userId, category })


            if (!product) {
                res.status(404).json({ message: "Такого велосипеда не существует" })
            }
            res.status(200).json(bike)
        } catch (error) {
            res.status(500).json("Ошибка при добавлении велосипеда")
        }
    }


    async DeleteBike(req, res) {
        try {
            const { id } = req.params
            const bike = await Bike.findByIdAndDelete(id)
            if (!bike) {
                res.status(404).json({ message: "Такого велосипеда не существует" })
            }
            res.status(200).json(!bike)
        } catch (err) {
            res.status(500).json("Ошибка при удалении велосипеда")
        }
    }


    async getBike(req, res) {
        try {
            const bike = await Bike.find()
            res.status(200).json(bike)
        } catch (error) {
            res.status(500).json("Ошибка при выведении велосипедов" + error)
        }


    }

    async getOneBike(req, res) {
        try {
            const { id } = req.params
            const bike = await Bike.findById(id)
            res.status(200).json(bike)
        } catch (error) {
            res.status(500).json("Ошибка при выведении велосипедов")
        }
    }
}

export default new BikeController();