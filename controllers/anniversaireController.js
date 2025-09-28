const Anniversaire = require('../models/Anniversaire');

exports.getAllAnniversaires = async (req, res) => {
    try {
        const anniversaires = await Anniversaire.find();
        res.status(200).json({ anniversaires, message: 'Anniversaires fetched successfully' });
    } catch (error) {
        res.status(500).json({ Error: error.message, message: 'Error fetching anniversaires' });
    }
};

exports.createAnniversaire = async (req, res) => {
    try {
        const anniversaire = await Anniversaire.create(req.body);
        res.status(201).json({ anniversaire, message: 'Anniversaire created successfully' });
    } catch (error) {
        res.status(500).json({ Error: error.message, message: 'Error creating anniversaire' });
    }
};

exports.getAnniversaireById = async (req, res) => {
    try {
        const anniversaire = await Anniversaire.findById(req.params.id);
        if (!anniversaire) {
            return res.status(404).json({ message: 'Anniversaire not found' });
        }
        res.status(200).json({ anniversaire, message: 'Anniversaire fetched successfully' });
    } catch (error) {
        res.status(500).json({ Error: error.message, message: 'Error fetching anniversaire' });
    }
};

exports.updateAnniversaire = async (req, res) => {
    try {
        const update = { ...req.body };
        const anniversaire = await Anniversaire.findByIdAndUpdate(req.params.id, update, { new: true, runValidators: true });
        if (!anniversaire) {
            return res.status(404).json({ message: 'Anniversaire not found' });
        }
        res.status(200).json({ anniversaire, message: 'Anniversaire updated successfully' });
    } catch (error) {
        res.status(500).json({ Error: error.message, message: 'Error updating anniversaire' });
    }
};

exports.deleteAnniversaire = async (req, res) => {
    try {
        const anniversaire = await Anniversaire.findByIdAndDelete(req.params.id);
        if (!anniversaire) {
            return res.status(404).json({ message: 'Anniversaire not found' });
        }
        res.status(200).json({ anniversaire, message: 'Anniversaire deleted successfully' });
    } catch (error) {
        res.status(500).json({ Error: error.message, message: 'Error deleting anniversaire' });
    }
};

exports.getAnniversaireToday = async (req, res) => {
  try {
    const today = new Date();
    const month = today.getMonth() + 1; 
    const day = today.getDate();

    const anniversaires = await Anniversaire.find({
      $expr: {
        $and: [
          { $eq: [{ $dayOfMonth: "$date" }, day] },
          { $eq: [{ $month: "$date" }, month] }
        ]
      }
    });

    if (anniversaires.length === 0) {
      return res.status(404).json({ message: "Pas d'anniversaires aujourd'hui le " + today.getDate() + "/" + (today.getMonth() + 1) + "/" + today.getFullYear()  });
    }

    res.status(200).json({ date: today, anniversaires, message: 'Anniversaires fetched successfully' });
  } catch (error) {
    res.status(500).json({ Error: error.message, message: 'Error fetching anniversaires' });
  }
};