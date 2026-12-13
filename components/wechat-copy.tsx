'use client';

import { useEffect, useRef, useState } from 'react';
import { IconBrandWechat, IconCheck } from '@tabler/icons-react';

import siteConfig from '@/site.config';

type WechatCopyProps = {
  variant?: 'icon' | 'inline';
  label?: string;
};

export const WechatCopy = ({
  variant = 'inline',
  label = '微信',
}: WechatCopyProps) => {
  const [copied, setCopied] = useState(false);
  const [toast, setToast] = useState<string | null>(null);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, []);

  const handleCopy = async () => {
    const id = siteConfig.author.wechat;
    let ok = false;
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(id);
        ok = true;
      }
    } catch {
      ok = false;
    }

    if (!ok) {
      try {
        const input = document.createElement('textarea');
        input.value = id;
        input.setAttribute('readonly', '');
        input.style.position = 'fixed';
        input.style.opacity = '0';
        document.body.appendChild(input);
        input.select();
        ok = document.execCommand('copy');
        document.body.removeChild(input);
      } catch {
        ok = false;
      }
    }

    setCopied(ok);
    setToast(ok ? `微信号已复制：${id}` : `微信号：${id}`);
    if (timerRef.current) clearTimeout(timerRef.current);
    timerRef.current = setTimeout(() => {
      setCopied(false);
      setToast(null);
    }, 2200);
  };

  return (
    <>
      {variant === 'icon' ? (
        <button
          type="button"
          onClick={handleCopy}
          title={`复制微信号：${siteConfig.author.wechat}`}
          aria-label={`复制微信号：${siteConfig.author.wechat}`}
          className="inline-flex cursor-pointer items-center justify-center rounded p-1 text-zinc-500 transition-colors hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-100"
        >
          {copied ? (
            <IconCheck size={17} className="stroke-[1.8px]" />
          ) : (
            <IconBrandWechat size={17} className="stroke-[1.6px]" />
          )}
        </button>
      ) : (
        <button
          type="button"
          onClick={handleCopy}
          title={`点击复制微信号：${siteConfig.author.wechat}`}
          className="inline-flex cursor-pointer items-center gap-1 underline decoration-zinc-300 underline-offset-4 transition-colors hover:text-zinc-900 hover:decoration-zinc-900 dark:decoration-zinc-700 dark:hover:text-zinc-100 dark:hover:decoration-zinc-100"
        >
          {label}
          <span className="font-fira-code text-xs text-zinc-400 dark:text-zinc-500">
            ({copied ? '已复制' : siteConfig.author.wechat})
          </span>
        </button>
      )}

      {toast && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-6 left-1/2 z-50 -translate-x-1/2 rounded-full bg-zinc-900 px-4 py-2 font-sans text-xs font-medium text-zinc-50 shadow-lg dark:bg-zinc-100 dark:text-zinc-900"
        >
          {toast}
        </div>
      )}
    </>
  );
};
