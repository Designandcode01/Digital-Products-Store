export default function SuccessPage() {
  return (
    <div className="max-w-xl mx-auto p-6 text-center">
      <h1 className="text-2xl font-bold">
        Payment Successful 🎉
      </h1>

      <p className="mt-4">
        Your product is ready for download.
      </p>

      <a
        href="/downloads/social-media-kit.zip"
        className="mt-6 inline-block bg-green-600 text-white px-6 py-3 rounded"
      >
        Download Now
      </a>
    </div>
  );
}