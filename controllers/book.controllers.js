import Book from "../models/Book.js";
import asyncHandler from "../utils/asynchandler.js";

export const getAllBooks = asyncHandler(async (req,res) =>{
    const {minPrice, maxPrice, inStock,search, sort = "createdAt", order = "desc",page,limit} = req.query;

    const filter = {};

    const sortObj = {[sort]:order === 'asc' ? 1 : -1}

    if(minPrice || maxPrice){
        filter.price = {};

        if(maxPrice) filter.price.$lte = Number(maxPrice);
        if(minPrice) filter.price.$gte = Number(minPrice);
    }

    if(inStock !== undefined){
        filter.inStock = inStock === 'true';
    }

    if(search){
        filter.title = {
            $regex: search,
            $options: "i"
        };
    }
    const cpage = Number(page) || 1;
    const climit = Number(limit) || 10;
    const skip = (cpage - 1) * climit;
    const books = await Book.find(filter).sort(sortObj).skip(skip).limit(climit).populate('author'); 

    return res.status(200).json({books,message:"Books"});
})

export const getBookById = asyncHandler(async(req,res) => {
    const {id} = req.params;

    const book = await Book.findById(id).populate('author');
    if(!book){
        return res.status(400).json({book,message:"Book not found with provided ID"});
    }

    return res.status(200).json({book,message:"Book found"});
})


export const createBook = asyncHandler(async(req,res) =>{
    const book = await Book.create(req.body);

    return res.status(200).json({book,message:"Book Created"});
    
})

export const updateBook = asyncHandler(async (req,res) => {
    const {id} = req.params;

    const book = await Book.findByIdAndUpdate(id,req.body,{new : true});

    if(!book){
        return res.status(400).json({book,message:"Book not found with provided ID"});
    }

    return res.status(200).json({book,message:"Book updated successfully"});
})

export const deleteBook = asyncHandler(async (req,res) =>{

    const {id} = req.params;

    const deletedBook = await Book.findByIdAndDelete(id);


    return res.status(200).json({deletedBook,message:"Deleted"});
})

export const addreview = asyncHandler(async (req,res)=>{
    const {id} = req.params;

    const book = await Book.findById(id);
    if(!book){
        return res.status(400).json({book,message:"Book not found with provided ID"});
    }

    book.reviews.push(req.body);
    await book.save();

    res.status(200).json({book,message:"Review updated successfully"});
})