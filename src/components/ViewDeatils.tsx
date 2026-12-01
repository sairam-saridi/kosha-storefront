

export default function ViewDetails() {
    return (
        <div aria-label="viewDetails-container" onClick={onClose} className="fixed inset-0 z-100 bg-[rgba(60,40,55,0.35)] backdrop-blur-sm flex justify-center items-center p-5">
            <section 
                aria-label="cart-section" role="dialog" 
                aria-modal="true" onClick={event => event.stopPropagation()}
                className="w-full max-w-[700px] max-h-[90vh] overflow-y-auto 
                rounded-lg shadow-[0_15px_45px_rgba(80,40,65,0.15)]
                animate-[modalAppear_0.2s_ease] bg-gray-100 flex gap-4">
                <div>
                    <img src="/placeholder.svg" alt="Product" className="w-full h-48 object-cover mb-2" />
                    <h3 className="text-lg font-semibold">Product Name</h3>
                        <p>Rating: 4.5/5</p>
                    <p className="text-xl font-bold">₹1,999</p>
                </div>
            </section>
        </div>

    )
}