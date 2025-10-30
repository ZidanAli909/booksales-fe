export default function Error() {
    return (
        <>
            <section className="py-8 bg-white md:py-16 dark:bg-gray-900 antialiased h-screen">
                <div className="mx-auto max-w-screen-xl text-center">
                    <h1 className="mb-4 text-4xl font-extrabold tracking-tight leading-none text-gray-900 md:text-5xl lg:text-6xl dark:text-white">
                        Oops! Something's wrong!
                    </h1>
                    <p className="mb-8 text-lg font-normal text-gray-500 lg:text-xl sm:px-16 xl:px-48 dark:text-gray-400">
                        We're sorry, but something went wrong.
                    </p>
                    <p className="mb-8 text-lg font-normal text-gray-500 lg:text-xl sm:px-16 xl:px-48 dark:text-gray-400">
                        This is probably a 404 error. Please check again the URL you want to visit and try again.
                        If it's not, the code error and its detail will usually appears instead (coming soon!).
                        Otherwise, please contact us!
                    </p>
                </div>
            </section>
        </>
    )
}