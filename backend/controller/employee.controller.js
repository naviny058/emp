const Employee = require('../models/employee.model')
const { sendSuccess, sendError } = require('../util')

const createEmployee = async (req, res) => {
  try {
    const employee = await Employee.create(req.body)

    return sendSuccess(res, 200, "Employee created Successfully", employee)

  } catch (error) {
    console.log(error)
    if (error.code === 11000 && error.keyPattern?.email) {
      return sendError(res, 400, "Email already exists");
    }
    return sendError(res, 500, error)
  }
}

const getAllEmployee = async (req, res) => {
  try {

    const employee = await Employee.find();
    return sendSuccess(res, 200, "Employee fetch successfully", employee)
  } catch (error) {
    console.log(error)
    return sendError(res, 500, error)
  }
}
const getEmployee = async (req, res) => {
  try {
    const { id } = req.params;

    const employee = await Employee.findById(id);

    if (!employee) {
      return sendError(res, 404, "Employee not found");
    }

    return sendSuccess(
      res,
      200,
      "Employee fetched successfully",
      employee
    );

  } catch (error) {
    console.log(error);
    return sendError(res, 500, error.message);
  }
};

const updateEmployee = async (req, res) => {
  try {
    const { id } = req.params;

    const employee = await Employee.findByIdAndUpdate(
      id,
      req.body,
      {
        new: true,
        runValidators: true,
      }
    );

    if (!employee) {
      return sendError(res, 404, "Employee not found");
    }

    return sendSuccess(
      res,
      200,
      "Employee updated successfully",
      employee
    );

  } catch (error) {
    console.log(error);

    if (error.code === 11000 && error.keyPattern?.email) {
      return sendError(res, 400, "Email already exists");
    }

    return sendError(res, 500, error.message);
  }
};

const deleteEmployee = async (req, res) => {
  try {
    const { id } = req.params;

    const employee = await Employee.findByIdAndDelete(id);

    if (!employee) {
      return sendError(res, 404, "Employee not found");
    }

    return sendSuccess(
      res,
      200,
      "Employee deleted successfully",
      employee
    );

  } catch (error) {
    console.log(error);
    return sendError(res, 500, error.message);
  }
};
module.exports = {
  createEmployee,
  getAllEmployee,
  getEmployee,
  updateEmployee,
  deleteEmployee
}