type QueryErrorStateProps = {
  title: string;
  message?: string | undefined;
};

export function QueryErrorState({ title, message }: QueryErrorStateProps) {
  return (
    <div className="rounded-2xl border border-destructive/30 bg-destructive/10 p-5">
      <h2 className="text-base font-medium text-destructive">{title}</h2>
      {message ? <p className="mt-1 text-sm text-destructive/90">{message}</p> : null}
    </div>
  );
}
