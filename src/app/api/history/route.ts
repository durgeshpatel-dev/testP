import { NextResponse } from 'next/server';
import fs from 'fs';
import path from 'path';

const historyFilePath = path.join(process.cwd(), 'testHistory.json');

export async function GET() {
  try {
    if (!fs.existsSync(historyFilePath)) {
      return NextResponse.json({});
    }
    const data = fs.readFileSync(historyFilePath, 'utf-8');
    return NextResponse.json(JSON.parse(data));
  } catch (err) {
    return NextResponse.json({});
  }
}

export async function POST(req: Request) {
  try {
    const { testId, attempt } = await req.json();
    let history: Record<string, unknown[]> = {};
    
    if (fs.existsSync(historyFilePath)) {
      try {
        const data = fs.readFileSync(historyFilePath, 'utf-8');
        if (data) {
          history = JSON.parse(data);
        }
      } catch (e) {
        // ignore parse error
      }
    }
    
    if (!history[testId]) {
      history[testId] = [];
    }
    
    history[testId].push(attempt);
    
    fs.writeFileSync(historyFilePath, JSON.stringify(history, null, 2), 'utf-8');
    return NextResponse.json(history);
  } catch (err) {
    console.error(err);
    return NextResponse.json({ error: 'Failed to save' }, { status: 500 });
  }
}
