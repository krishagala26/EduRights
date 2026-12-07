// // Owner: Member 4 (Knowledge Hub + Content) with Member 2 for API wiring
// // TODO: implement CRUD against the Module model.

// // @route  GET /api/modules
// export const getModules = async (req, res) => {
//   res.status(501).json({ success: false, message: "Not implemented yet" });
// };

// // @route  GET /api/modules/:id
// export const getModuleById = async (req, res) => {
//   res.status(501).json({ success: false, message: "Not implemented yet" });
// };

import mongoose from "mongoose";
import Module from "../models/Module.js";

// @desc    Get all modules (optional ?ageGroup=kids|teen|all)
// @route   GET /api/modules
export const getModules = async (req, res, next) => {
  try {
    const filter = {};
    if (req.query.ageGroup && req.query.ageGroup !== "all") {
      filter.ageGroup = { $in: [req.query.ageGroup, "all"] };
    }

    const modules = await Module.find(filter).sort({ order: 1, createdAt: 1 });
    res.status(200).json({ success: true, count: modules.length, data: modules });
  } catch (error) {
    next(error);
  }
};

// @desc    Get single module by Mongo _id or slug
// @route   GET /api/modules/:idOrSlug
export const getModuleById = async (req, res, next) => {
  try {
    const { idOrSlug } = req.params;
    let moduleDoc = null;

    if (mongoose.Types.ObjectId.isValid(idOrSlug)) {
      moduleDoc = await Module.findById(idOrSlug);
    }
    if (!moduleDoc) {
      moduleDoc = await Module.findOne({ slug: idOrSlug.toLowerCase() });
    }

    if (!moduleDoc) {
      return res.status(404).json({ success: false, message: "Module not found" });
    }

    res.status(200).json({ success: true, data: moduleDoc });
  } catch (error) {
    next(error);
  }
};

// @desc    Create a new module
// @route   POST /api/modules
export const createModule = async (req, res, next) => {
  try {
    const created = await Module.create(req.body);
    res.status(201).json({ success: true, data: created });
  } catch (error) {
    if (error.code === 11000) {
      return res.status(400).json({ success: false, message: "Module slug already exists" });
    }
    next(error);
  }
};