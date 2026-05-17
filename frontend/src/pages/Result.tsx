import { useLocation, Link } from 'react-router-dom';
import Button from '@/components/common/Button';

const Result = () => {

    const location = useLocation();

    const prediction = location.state?.prediction;

    console.log('REAL PREDICTION DATA:', prediction);

    // =========================================
    // NO DATA
    // =========================================

    if (!prediction) {

        return (

            <div className="min-h-screen flex items-center justify-center bg-gray-100 p-6">

                <div className="bg-white rounded-3xl shadow-2xl p-10 text-center max-w-2xl w-full">

                    <h1 className="text-4xl font-extrabold text-red-600 mb-4">
                        Prediction Not Found
                    </h1>

                    <p className="text-gray-600 text-lg mb-8">
                        Please upload a CT image and try again.
                    </p>

                    <Link to="/predict">

                        <button className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-xl text-lg font-semibold transition">
                            Go Back
                        </button>

                    </Link>

                </div>

            </div>
        );
    }

    // =========================================
    // REAL BACKEND VALUES
    // =========================================

    const binary_result =
        prediction.binary_result || 'UNKNOWN';

    const confidence =
        Math.round(
            Number(prediction.binary_confidence ?? 0) * 100
        );

    const risk_level =
        prediction.risk_level || 'UNKNOWN';

    const prediction_status =
        prediction.prediction_status || 'SUCCESS';

    const recommendation =
        prediction.recommendation ||
        'Medical review recommended.';

    const stage_result =
        prediction.stage_result;

    const model_used =
        prediction.model_used || 'CNN_RNN';

    const inference_time =
        prediction.inference_time_ms || 0;

    const isCancer =
        binary_result === 'MALIGNANT';

    // =========================================
    // UI
    // =========================================

    return (

        <div className="min-h-screen bg-gray-100 py-10 px-6">

            <div className="max-w-6xl mx-auto">

                {/* HEADER */}

                <div className="flex items-center justify-between mb-8 flex-wrap gap-4">

                    <div>

                        <h1 className="text-5xl font-extrabold text-gray-900 mb-2">
                            Prediction Results
                        </h1>

                        <p className="text-gray-500 text-lg">
                            Analysis ID: #{prediction.id}
                        </p>

                    </div>

                    <Link to="/predict">

                        <button className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-xl font-semibold shadow-md transition">
                            New Analysis
                        </button>

                    </Link>

                </div>

                {/* MAIN CARD */}

                <div className="bg-white rounded-3xl shadow-2xl overflow-hidden border border-gray-200">

                    {/* TOP RESULT SECTION */}

                    <div
                        className={`px-10 py-10 ${
                            isCancer
                                ? 'bg-red-600'
                                : 'bg-green-600'
                        }`}
                    >

                        <div className="flex justify-between items-center flex-wrap gap-6">

                            <div>

                                <p className="text-white/90 text-xl mb-3">
                                    AI Classification
                                </p>

                                <h2 className="text-7xl font-extrabold text-white">
                                    {binary_result}
                                </h2>

                            </div>

                            <div className="bg-white/20 backdrop-blur-sm px-8 py-6 rounded-3xl">

                                <p className="text-white text-xl mb-2">
                                    Confidence Score
                                </p>

                                <h3 className="text-6xl font-extrabold text-white">
                                    {confidence}%
                                </h3>

                            </div>

                        </div>

                    </div>

                    {/* BODY */}

                    <div className="p-10 space-y-10">

                        {/* STATUS CARDS */}

                        <div className="grid md:grid-cols-3 gap-6">

                            <div className="bg-gray-50 rounded-2xl border border-gray-200 p-6">

                                <p className="text-gray-500 uppercase text-sm font-semibold mb-2">
                                    Status
                                </p>

                                <h3 className="text-3xl font-bold text-green-600">
                                    {prediction_status}
                                </h3>

                            </div>

                            <div className="bg-gray-50 rounded-2xl border border-gray-200 p-6">

                                <p className="text-gray-500 uppercase text-sm font-semibold mb-2">
                                    Risk Level
                                </p>

                                <h3
                                    className={`text-3xl font-bold ${
                                        risk_level === 'HIGH'
                                            ? 'text-red-600'
                                            : risk_level === 'MEDIUM'
                                            ? 'text-yellow-600'
                                            : 'text-green-600'
                                    }`}
                                >
                                    {risk_level}
                                </h3>

                            </div>

                            <div className="bg-gray-50 rounded-2xl border border-gray-200 p-6">

                                <p className="text-gray-500 uppercase text-sm font-semibold mb-2">
                                    Model Used
                                </p>

                                <h3 className="text-3xl font-bold text-blue-600">
                                    {model_used}
                                </h3>

                            </div>

                        </div>

                        {/* STAGE */}

                        {stage_result && (

                            <div className="bg-red-50 border border-red-200 rounded-2xl p-8">

                                <p className="text-red-500 uppercase font-semibold text-sm mb-2">
                                    Cancer Stage
                                </p>

                                <h2 className="text-5xl font-extrabold text-red-700">
                                    {stage_result}
                                </h2>

                            </div>
                        )}

                        {/* RECOMMENDATION */}

                        <div className="bg-blue-50 border border-blue-200 rounded-2xl p-8">

                            <h3 className="text-3xl font-bold text-blue-800 mb-4">
                                Recommendation
                            </h3>

                            <p className="text-xl text-blue-700 leading-relaxed">
                                {recommendation}
                            </p>

                        </div>

                        {/* EXTRA INFO */}

                        <div className="grid md:grid-cols-2 gap-6">

                            <div className="bg-gray-50 rounded-2xl border border-gray-200 p-6">

                                <p className="text-gray-500 uppercase text-sm font-semibold mb-2">
                                    Confidence
                                </p>

                                <h3 className="text-5xl font-extrabold text-gray-900">
                                    {confidence}%
                                </h3>

                            </div>

                            <div className="bg-gray-50 rounded-2xl border border-gray-200 p-6">

                                <p className="text-gray-500 uppercase text-sm font-semibold mb-2">
                                    Inference Time
                                </p>

                                <h3 className="text-5xl font-extrabold text-gray-900">
                                    {inference_time}ms
                                </h3>

                            </div>

                        </div>

                    </div>

                </div>

            </div>

        </div>
    );
};

export default Result;