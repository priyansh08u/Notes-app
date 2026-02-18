const express = require ('express') ;
const app = express() ;

app.use(express.json()) ;
const notes = []

app.post('/notes', (req, res) => {
    notes.push(req.body);
    
    res.status(201).json({
        message: 'Note created sucessfullY',
    })
    
}) 

app.get('/notes', (req, res) => {

    res.status(200).json({
        message: "note send sucessfully",
        notes: notes
    })
})

app.delete('/notes/:index', (req, res) => {

    const index = req.params.index ;
    delete notes[index] ;

    res.status(200).json({
        message: "note deleted sucessfully" ,
    })
})

app.patch('/notes/:index', (req, res) =>{

    const index = req.params.index ;
    let description = req.body.description ;
     
   notes[index].description = description ;

    res.status(200). json({
        message: " note description is updated sucessfully",
    })
})

module.exports = app ;
