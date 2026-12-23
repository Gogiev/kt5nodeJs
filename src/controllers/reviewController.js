import Review from "../models/Review.js"
import Bike from "../models/Bike.js"

class ReviewController{
    async CreateReview(req,res){
        try{
            const {productID, rating, text} = req.body
            const userID = req.user._id

            if(!productID || !rating || !text){
               return res.status(400).json({message:" Заполните все поля"})
            }


            const product = await Product.findById(productID)
            if(!product){
                return res.status(404).json({message: "Товар не найден"})
            }

            const existing = await Review.findOne({product: productID, user: userID})

            if(existing){
                return res.status(400).json({message: "Вы уже оставляли отзыв на этот товар"})
            }

            const review = await  Review.create({
                product:productID,
                user: userID,
                rating: Number(rating),
                text

            })

            const userRating = await review.populate("user","firstName lastName")

            res.status(200).json(userRating)
        }catch(err){
            res.status(500).json("Ошибка при добавления отзыва:" + err)
        }
    }
}






export default new ReviewController()