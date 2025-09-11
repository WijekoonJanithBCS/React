const users = require('./model');


const getUsers = (req, res, next) => {
    users.find()
        .then(response => {
            res.json({response})
        })
        .catch(error => {
            res.json({
                message: error
            })
        })
};

const addUser = (req, res, next) => {
    const user = new users({
        id: req.body.id,
        name: req.body.name,
    });

    user.save()
        .then(response => { 
            res.json({response})
                
        })
        .catch(error => {
            res.json({  error })
        });

        }

        const updateUser = (req, res, next) => {
            const {id, name } = req.body;
            //const name = req.body.name;
            users.updateOne({id: id}, { $set: { name: name }})
                .then(response => {
                    res.json({response})
                })
                .catch(error => {
                    res.json({  error })
                });
        } 
        
        const deleteUser = (req, res, next) => {
            const id = req.body.id;
            users.deleteOne({id: id})
                .then(response => {
                    res.json(response)
                })
                .catch(error => {
                    res.json({  error })
                });
        }


exports.getUsers = getUsers;
exports.addUser = addUser;
exports.updateUser = updateUser;
exports.deleteUser = deleteUser;    
