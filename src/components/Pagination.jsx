import { useContext } from "react";
import { AppContext } from "../Context/AppContext";

function Pagination() {
    const { page, handlePageChange, totalPages } = useContext(AppContext);

    if (!totalPages || totalPages <= 1) {
        return null; // Don't show pagination if there's only one page or no data
    }

    return (
        <div className="w-full max-w-4xl mx-auto px-4 md:px-8 py-8">
            <div className="flex justify-center items-center space-x-4">
                {page > 1 && (
                    <button
                        className="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600 transition-colors"
                        onClick={() => handlePageChange(page - 1)}
                    >
                        Previous
                    </button>
                )}

                <span className="text-gray-600">
                    Page {page} of {totalPages}
                </span>

                {page < totalPages && (
                    <button
                        className="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600 transition-colors"
                        onClick={() => handlePageChange(page + 1)}
                    >
                        Next
                    </button>
                )}
            </div>
        </div>
    );
}

export default Pagination;
