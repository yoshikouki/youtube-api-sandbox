"use client";

export const CopyJsonButton = ({ data }: { data: unknown }) => {
  const handleCopy = () => {
    const jsonString = JSON.stringify(data, null, 2);
    navigator.clipboard.writeText(jsonString).then(
      () => {
        console.log("JSON data copied to clipboard!");
      },
      (err) => {
        alert("Failed to copy JSON data: " + err);
      }
    );
  };

  return (
    <button
      onClick={handleCopy}
      className="mb-4 rounded bg-blue-500 px-4 py-2 text-white hover:bg-blue-600"
    >
      Copy JSON Data
    </button>
  );
};
