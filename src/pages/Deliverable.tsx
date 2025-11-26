import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
// @ts-ignore - Vite raw import
import deliverableContent from '../deliverable.md?raw';

export default function Deliverable() {

  return (
    <div className="min-h-screen py-8 px-4 bg-gradient-to-b from-christmas-darkGreen to-christmas-green">
      <div className="max-w-4xl mx-auto">
        <div className="bg-christmas-darkGreen/50 rounded-3xl p-8 md:p-12 border-2 border-christmas-gold/30">
          <div className="prose prose-invert prose-lg max-w-none">
            <style>{`
              .prose {
                color: #fffaf0;
              }
              .prose h1 {
                color: #ffd700;
                font-family: 'Playfair Display', serif;
                font-size: 2.5em;
                margin-top: 0;
                margin-bottom: 0.5em;
                border-bottom: 2px solid #ffd700;
                padding-bottom: 0.3em;
              }
              .prose h2 {
                color: #ffd700;
                font-family: 'Playfair Display', serif;
                font-size: 2em;
                margin-top: 1.5em;
                margin-bottom: 0.5em;
                border-bottom: 1px solid rgba(255, 215, 0, 0.3);
                padding-bottom: 0.3em;
              }
              .prose h3 {
                color: #fffaf0;
                font-family: 'Playfair Display', serif;
                font-size: 1.5em;
                margin-top: 1.2em;
                margin-bottom: 0.5em;
              }
              .prose h4 {
                color: #fffaf0;
                font-size: 1.2em;
                margin-top: 1em;
                margin-bottom: 0.5em;
              }
              .prose p {
                color: #fffaf0;
                line-height: 1.7;
                margin-bottom: 1em;
              }
              .prose ul, .prose ol {
                color: #fffaf0;
                margin-bottom: 1em;
                padding-left: 1.5em;
              }
              .prose li {
                margin-bottom: 0.5em;
                line-height: 1.6;
              }
              .prose code {
                background-color: rgba(255, 215, 0, 0.1);
                color: #ffd700;
                padding: 0.2em 0.4em;
                border-radius: 0.3em;
                font-size: 0.9em;
              }
              .prose pre {
                background-color: rgba(0, 0, 0, 0.3);
                border: 1px solid rgba(255, 215, 0, 0.3);
                border-radius: 0.5em;
                padding: 1em;
                overflow-x: auto;
                margin-bottom: 1em;
              }
              .prose pre code {
                background-color: transparent;
                color: #fffaf0;
                padding: 0;
              }
              .prose {
                overflow-x: auto;
              }
              .prose table {
                width: 100%;
                border-collapse: collapse;
                margin-bottom: 1.5em;
                min-width: 100%;
                table-layout: auto;
              }
              .prose th {
                background-color: rgba(255, 215, 0, 0.2);
                color: #ffd700;
                padding: 0.75em 1em;
                text-align: left;
                border: 1px solid rgba(255, 215, 0, 0.3);
                font-weight: bold;
              }
              .prose td {
                padding: 0.75em 1em;
                border: 1px solid rgba(255, 215, 0, 0.2);
                color: #fffaf0;
              }
              .prose tr:nth-child(even) {
                background-color: rgba(255, 215, 0, 0.05);
              }
              @media (max-width: 768px) {
                .prose table {
                  font-size: 0.9em;
                }
                .prose th,
                .prose td {
                  padding: 0.5em 0.75em;
                }
              }
              .prose blockquote {
                border-left: 4px solid #ffd700;
                padding-left: 1em;
                margin-left: 0;
                color: #fffaf0;
                font-style: italic;
              }
              .prose a {
                color: #ffd700;
                text-decoration: underline;
              }
              .prose a:hover {
                color: #fffaf0;
              }
              .prose strong {
                color: #ffd700;
                font-weight: bold;
              }
              .prose hr {
                border-color: rgba(255, 215, 0, 0.3);
                margin: 2em 0;
              }
            `}</style>
            <ReactMarkdown remarkPlugins={[remarkGfm]}>{deliverableContent}</ReactMarkdown>
          </div>
        </div>
      </div>
    </div>
  );
}

