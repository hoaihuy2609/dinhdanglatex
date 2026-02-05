
import { FormatOption } from './types';

export const FORMAT_OPTIONS: FormatOption[] = [
  {
    id: 'vn-physics',
    label: 'VN Physics Style',
    description: 'Format exactly as Vietnamese physics exams: Red "Câu", Blue centered "Lời giải", decimal commas.',
    systemPrompt: `Format the input as a professional Vietnamese physics problem. 
REQUIRED STRUCTURE for each question:
1. QUESTION HEADER: "\\textcolor{red}{\\textbf{Câu [Số]:}}" followed by the question text.
2. OPTIONS (if any): List as "\\textbf{A.}", "\\textbf{B.}", "\\textbf{C.}", "\\textbf{D.}" on separate lines.
3. DATA SECTION: "\\textbf{Dữ kiện:}" followed by an "itemize" environment for each given value. Use decimal commas (e.g., 50,3 instead of 50.3) for all numbers.
4. SOLUTION HEADER: "\\begin{center} \\textcolor{blue}{\\textbf{Lời giải:}} \\end{center}" on a new line.
5. EXPLANATION: Detailed steps in Vietnamese.
6. FORMULAS: Use display math (\\[ ... \\]) for calculations. Use \\frac for fractions.
7. CONCLUSION: "\\textbf{Kết luận:}" followed by the final result and choice (e.g., "Giá trị trung bình là 50,3^\\circ C. Chọn đáp án \\textbf{D}.").

RULES:
- Use ^\\circ C for degrees Celsius.
- Use \\times for multiplication.
- Ensure all text is in proper Vietnamese.
- DO NOT use markdown code blocks in the output.`
  },
  {
    id: 'standard',
    label: 'Standard Scientific',
    description: 'Clean indentation, proper spacing around operators, and standard environments.',
    systemPrompt: 'Format the following LaTeX code to follow standard professional academic styles. Ensure proper indentation (2 spaces), spaces around binary operators (=, +, -), and correct nesting of environments. Maintain all content exactly as is.'
  },
  {
    id: 'modern-math',
    label: 'Modern Mathematics',
    description: 'Prefer align* over eqnarray, use \\left/\\right properly, and clean up inline math.',
    systemPrompt: 'Format the LaTeX math code. Replace outdated environments like eqnarray with align*. Ensure all brackets use \\left and \\right where appropriate for scaling. Clean up redundant braces and fix common spacing issues in formulas.'
  },
  {
    id: 'compact',
    label: 'Compact Draft',
    description: 'Minimize whitespace while keeping it valid for draft reviewing.',
    systemPrompt: 'Format the LaTeX to be compact but readable. Reduce excessive blank lines between paragraphs and inside environments while maintaining valid syntax.'
  }
];

export const SYSTEM_BASE_PROMPT = `
You are an expert LaTeX formatter and software engineer. 
Your goal is to transform the provided LaTeX code into a specific, high-quality, standardized format.
Rules:
1. Do NOT change the content or meaning of the text.
2. Fix broken syntax if it's obvious (e.g., missing closing braces).
3. Ensure consistent indentation.
4. Add comments sparingly if logic needs clarification.
5. Return ONLY the formatted LaTeX code. No explanations, no markdown code blocks like \`\`\`latex.
`;
