const express =require('express')
const dotenv= require('dotenv')
dotenv.config()
const db=require('./db')

const app =express() //create an express application
app.use(express.json())

// book endpt
app.get("/books",async(req,res) =>{
    const sql="SELECT *FROM books"
    const[rows] =await db.execute(sql)
    res.json(rows)
})

app.get("/books/:bookid",async(req,res)=> {
    const sql ="SELECT *FROM books WHERE id=?"
    const[rows] =await db.execute(sql,[req.params.bookid])
    if(rows[0])
        res.json(rows[0])
    else
        res.json("book not found")
})
app.post("/books",async(req,res)=>{
    const sql ="INSERT INTO books VALUES(?,?,?,?,?)"
    const{id,name,author,subject,price}=req.body
    const[result] =await db.execute(sql,[id,name,author,subject,price])
    if(result.affectedRows === 1)
        res.json("Book Saved")
    else
        res.json("Book not saved")
})
app.put("/books/:bookid",async(req,res)=>{
    const sql ="UPDATE books SET name=? ,author=?,subject=?,price=? WHERE id=?"
    const{name ,author,subject,price} =req.body
    const[result] =await db.execute(sql,[name,author,subject,price,req.params.bookid])
    if(result.affectedRows ===1)
        res.json("Book updated")
    else
        res.json("Book not updated")
})
app.patch("/books/:bookid/changeprice/:newprice",async(req,res)=> {
    const sql ="UPDATE books SET price=? WHERE id=?"
    const [result] =await db.execute(sql,[req.params.newprice,req.params.bookid])
    if(result.affectedRows ===1)
        res.json("Book price updated")
    else
        res.json("Book Price not updated")
})
app.delete("/books/:bookid",async(req,res) =>{
    const sql ="DELETE FROM books WHERE id=?"
    const [result] =await db.execute(sql,[req.params.bookid])
    if(result.affectedRows ===1)
        res.json("Book Deleted")
    else
        res.json("Book not deleted")
})

app.listen(process.env.PORT, (err) => {
    console.log(`server started at port ${process.env.PORT}`)
})


