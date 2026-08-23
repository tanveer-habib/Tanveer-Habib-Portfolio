const ProjectCardSkeleton = () => {
    return (
        Array(4).fill("").map((_, i) => (
            <article key={i} aria-label="Loading project" aria-busy="true" className="overflow-hidden rounded-xl border  border-border/70 bg-card p-1">
                <div className="relative mx-auto aspect-525/250 overflow-hidden rounded-md">
                    <div className="absolute animate-pulse inset-0 bg-muted/30" />
                    <div className="absolute right-3 top-3 w-10 h-6 animate-pulse rounded-full bg-black/50" />
                </div>

                <div className="space-y-4 border-t border-border px-4 py-4">
                    <div className="h-7 w-2/3 animate-pulse rounded-md bg-muted/50" />
                    <div className="space-y-2">
                        <div className="h-4 w-full animate-pulse rounded bg-muted/20" />
                        <div className="h-4 w-11/12 animate-pulse rounded bg-muted/20" />
                        <div className="h-4 w-3/5 animate-pulse rounded bg-muted/20" />
                    </div>

                    <div className="space-y-2 pt-1">
                        {["w-4/5", "w-3/4", "w-5/6", "w-2/3"].map((width) => (
                            <div key={width} className={`h-4 animate-pulse rounded bg-muted/20 ${width}`} />
                        ))}
                    </div>

                    <div className="flex flex-wrap gap-1.5 pt-1">
                        {["w-12", "w-16", "w-14", "w-20", "w-15", "w-30"].map((width) => (
                            <div key={width} className={`h-5 animate-pulse rounded border border-border bg-muted/20 ${width}`} />
                        ))}
                    </div>

                    <div className="flex gap-4 pt-1">
                        <div className="h-7 w-24 animate-pulse rounded-md bg-muted/50" />
                        <div className="h-7 w-16 animate-pulse rounded-md bg-muted/20" />
                    </div>
                </div>
            </article>
        ))
    )
}

export default ProjectCardSkeleton;