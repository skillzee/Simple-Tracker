import { Request, Response } from "express";
import Hospital from "../models/hospital";

export class HospitalController {
  public async addHospital(req: Request, res: Response): Promise<void> {
    try {
      const hospitalData = req.body;
      const newHospital = new Hospital(hospitalData);
      await newHospital.save();
      res.status(201).json(newHospital);
    } catch (error) {
      res
        .status(500)
        .json({
          message: "Error adding hospital",
          error: error instanceof Error ? error.message : String(error),
        });
    }
  }

  public async fetchHospitals(req: Request, res: Response): Promise<void> {
    try {
      const hospitals = await Hospital.find();
      res.status(200).json(hospitals);
    } catch (error) {
      res
        .status(500)
        .json({
          message: "Error fetching hospitals",
          error: error instanceof Error ? error.message : String(error),
        });
    }
  }
}
