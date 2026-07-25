import React, { useState } from 'react';
import { X, Rocket, Download, FileCode, Check, Copy, Terminal, ExternalLink } from 'lucide-react';

interface DeployGuideModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const DeployGuideModal: React.FC<DeployGuideModalProps> = ({ isOpen, onClose }) => {
  const [copiedKey, setCopiedKey] = useState(false);

  if (!isOpen) return null;

  const sampleEnvText = `GEMINI_API_KEY="your_gemini_api_key_here"`;

  const handleCopyEnv = async () => {
    try {
      await navigator.clipboard.writeText(sampleEnvText);
      setCopiedKey(true);
      setTimeout(() => setCopiedKey(false), 2000);
    } catch {
      // Fallback
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/40 backdrop-blur-xs animate-fade-in">
      <div className="bg-white rounded-3xl w-full max-w-2xl max-h-[85vh] shadow-2xl border border-amber-100 flex flex-col overflow-hidden">
        {/* Modal Header */}
        <div className="p-5 border-b border-slate-100 flex items-center justify-between bg-gradient-to-r from-amber-50 to-emerald-50">
          <div className="flex items-center gap-2.5">
            <div className="p-2 rounded-xl bg-amber-100 text-amber-700">
              <Rocket className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-bold text-slate-800 text-base">
                Vercel 배포 & 배포용 ZIP 파일 안내
              </h3>
              <p className="text-xs text-slate-500">
                1-Click Vercel 배포 가이드와 프로젝트 구조 설명
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-full hover:bg-slate-200/60 text-slate-400 hover:text-slate-600 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-6 overflow-y-auto space-y-6 flex-1 text-xs sm:text-sm text-slate-700 leading-relaxed">
          {/* Key Architecture Info */}
          <div className="p-4 rounded-2xl bg-emerald-50 border border-emerald-200 space-y-2">
            <h4 className="font-bold text-emerald-800 flex items-center gap-1.5 text-sm">
              <FileCode className="w-4 h-4 text-emerald-600" />
              <span>완벽 분리된 Vercel 웹앱 구조</span>
            </h4>
            <p className="text-emerald-900">
              이 애플리케이션은 요구사항에 맞춰 <strong>프론트엔드 Single-Page Application</strong>과 <strong>서버리스 함수 (<code className="bg-emerald-100 px-1.5 py-0.5 rounded font-mono">api/generate.js</code>)</strong>로 분리되어 있습니다.
            </p>
            <ul className="list-disc list-inside space-y-1 text-emerald-800 pl-1 pt-1">
              <li><strong>Frontend Entry:</strong> <code className="bg-emerald-100 px-1 rounded font-mono">index.html</code> (React + Vite)</li>
              <li><strong>API Gateway:</strong> <code className="bg-emerald-100 px-1 rounded font-mono">api/generate.js</code> (Vercel Serverless Node.js)</li>
              <li><strong>보안:</strong> API 키는 클라이언트에 직접 쓰지 않고 <code className="bg-emerald-100 px-1 rounded font-mono">GEMINI_API_KEY</code> 환경변수에서 읽습니다.</li>
            </ul>
          </div>

          {/* Vercel Deployment Steps */}
          <div className="space-y-3">
            <h4 className="font-bold text-slate-800 text-sm flex items-center gap-1.5">
              <Terminal className="w-4 h-4 text-sky-600" />
              <span>Vercel 배포 방법 (3단계)</span>
            </h4>

            <ol className="space-y-3 border-l-2 border-slate-200 pl-4 ml-1">
              <li className="space-y-1">
                <div className="font-bold text-slate-800">1. GitHub 레포지토리에 푸시</div>
                <p className="text-slate-500 text-xs">
                  AI Studio 상단 메뉴의 레포지토리 내보내기/ZIP 다운로드 기능으로 프로젝트를 내려받아 GitHub에 업로드하세요. (<code className="bg-slate-100 px-1 py-0.5 rounded">README.md</code>, <code className="bg-slate-100 px-1 py-0.5 rounded">.gitignore</code>, <code className="bg-slate-100 px-1 py-0.5 rounded">LICENSE</code> 포함)
                </p>
              </li>
              <li className="space-y-1">
                <div className="font-bold text-slate-800">2. Vercel에서 레포지토리 임포트</div>
                <p className="text-slate-500 text-xs">
                  <a
                    href="https://vercel.com"
                    target="_blank"
                    rel="noreferrer"
                    className="text-sky-600 underline font-semibold inline-flex items-center gap-0.5"
                  >
                    Vercel Dashboard <ExternalLink className="w-3 h-3" />
                  </a>
                  에 접속한 후 <strong>Add New Project</strong>에서 해당 GitHub 레포지토리를 선택하세요.
                </p>
              </li>
              <li className="space-y-1">
                <div className="font-bold text-slate-800">3. 환경변수 (Environment Variables) 입력</div>
                <p className="text-slate-500 text-xs mb-1.5">
                  Vercel 프로젝트 설정의 <strong>Environment Variables</strong>란에 <code className="bg-slate-100 px-1 py-0.5 rounded">GEMINI_API_KEY</code>를 등록하세요.
                </p>
                <div className="p-3 bg-slate-900 text-amber-300 rounded-xl font-mono text-xs flex items-center justify-between">
                  <span>GEMINI_API_KEY="your_api_key"</span>
                  <button
                    onClick={handleCopyEnv}
                    className="p-1 rounded hover:bg-slate-800 text-slate-300 hover:text-white"
                  >
                    {copiedKey ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                  </button>
                </div>
              </li>
            </ol>
          </div>

          {/* Download Information */}
          <div className="p-4 rounded-2xl bg-amber-50 border border-amber-200 space-y-2">
            <h4 className="font-bold text-amber-900 flex items-center gap-1.5 text-xs sm:text-sm">
              <Download className="w-4 h-4 text-amber-600" />
              <span>ZIP 내보내기 방법</span>
            </h4>
            <p className="text-slate-600 text-xs">
              AI Studio 오른쪽 상단의 <strong>Settings &gt; Export Code / Download ZIP</strong> 버튼을 눌러 전체 프로젝트 소스코드를 한 번에 압축파일로 다운로드할 수 있습니다.
            </p>
          </div>
        </div>

        {/* Modal Footer */}
        <div className="p-4 border-t border-slate-100 bg-slate-50 text-right">
          <button
            onClick={onClose}
            className="px-5 py-2.5 rounded-xl bg-slate-800 text-white font-bold text-xs hover:bg-slate-900 transition-all"
          >
            확인했습니다
          </button>
        </div>
      </div>
    </div>
  );
};
