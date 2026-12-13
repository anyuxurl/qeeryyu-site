import Link from 'next/link';

export default function NotFound() {
  return (
    <div className="mx-auto flex max-w-prose flex-col items-center justify-center py-20 text-center">
      <p className="font-fira-code text-5xl font-black text-zinc-300 dark:text-zinc-700">
        404
      </p>
      <p className="mt-4 text-zinc-600 dark:text-zinc-400">
        这里什么也没有找到。
      </p>
      <Link
        href="/"
        className="mt-6 text-sm text-zinc-900 underline decoration-zinc-400 underline-offset-4 transition-colors hover:decoration-zinc-900 dark:text-zinc-100 dark:hover:decoration-zinc-100"
      >
        返回首页
      </Link>
    </div>
  );
}
