const { getAllEmployee, createEmployee, getEmployee, deleteEmployee, updateEmployee } = require("../controller/employee.controller")

const express = require('express')
const router = express.Router()

router.post('/', createEmployee)
router.get('/', getAllEmployee)
router.get('/:id', getEmployee)
router.put('/:id', updateEmployee)
router.delete('/:id', deleteEmployee)

module.exports = router