import { Request, Response } from 'express'

export const getTest = (req: Request, res: Response) => {
  const testId = req.query.id

  res.json({ id: testId, name: 'Angel' })
}
