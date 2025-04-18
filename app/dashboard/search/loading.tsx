import Grid from 'components/grid';

export default function Loading() {
  return (
    <Grid className="sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 lg:gap-x-12 xl:grid-cols-5">
      {Array(12)
        .fill(0)
        .map((_, index) => {
          return (
            <Grid.Item key={index} className="animate-pulse bg-neutral-100 dark:bg-neutral-900" />
          );
        })}
    </Grid>
  );
}
