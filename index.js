import 'dotenv/config'
const ex= require('express');
const app= ex();
const PORT=6000;
app.get('/', (res, req)=>{
    res.setEncoding("Hello ayaan");
})
app.get('/About', (res, req)=>{
    res.setEncoding("This is About Page");
})
app.get('/Contact', (res, req)=>{
    res.setEncoding("This is Contact Page");
})
.listen(PORT, ()=>{
    console.log(`server is running on port ${PORT}`);
});