
import express from 'express';

export const app = express();

app.use(express.json());

// (Do not modify) Health check endpoint
app.get('/health', function (_, res) {
  res.sendStatus(200);
});

// Helper function to validate operands
function getOperands(a: unknown, b: unknown) {
  if (
    typeof a !== 'string' ||
    typeof b !== 'string' ||
    a.trim() === '' ||
    b.trim() === ''
  ) {
    return null;
  }

  const numA = Number(a);
  const numB = Number(b);

  if (!Number.isFinite(numA) || !Number.isFinite(numB)) {
    return null;
  }

  return { a: numA, b: numB };
}

// Add endpoint
app.get('/api/v1/add', function (req, res) {
  const operands = getOperands(req.query.a, req.query.b);

  if (!operands) {
    return res.status(400).json({ error: 'Invalid operands' });
  }

  const { a, b } = operands;
  res.status(200).json({ result: a + b });
});

// Subtract endpoint
app.get('/api/v1/subtract', function (req, res) {
  const operands = getOperands(req.query.a, req.query.b);

  if (!operands) {
    return res.status(400).json({ error: 'Invalid operands' });
  }

  const { a, b } = operands;
  res.status(200).json({ result: a - b });
});

// Multiply endpoint
app.get('/api/v1/multiply', function (req, res) {
  const operands = getOperands(req.query.a, req.query.b);

  if (!operands) {
    return res.status(400).json({ error: 'Invalid operands' });
  }

  const { a, b } = operands;
  res.status(200).json({ result: a * b });
});

// Divide endpoint
app.get('/api/v1/divide', function (req, res) {
  const operands = getOperands(req.query.a, req.query.b);

  if (!operands) {
    return res.status(400).json({ error: 'Invalid operands' });
  }

  const { a, b } = operands;

  if (b === 0) {
    return res.status(400).json({ error: 'Division by zero' });
  }

  res.status(200).json({ result: a / b });
});
