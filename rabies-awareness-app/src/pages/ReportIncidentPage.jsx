import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { MapPin } from 'lucide-react';
import { postIncident } from '../api';

const ReportIncidentPage = () => {
  const { register, handleSubmit, formState: { errors }, setValue, reset } = useForm();
  const [isLocating, setIsLocating] = useState(false);
  const [submitStatus, setSubmitStatus] = useState('');

  const handleGetLocation = () => {
    setIsLocating(true);
    navigator.geolocation.getCurrentPosition(
      (position) => {
        const { latitude, longitude } = position.coords;
        setValue('location', `Lat: ${latitude.toFixed(4)}, Lon: ${longitude.toFixed(4)}`);
        setIsLocating(false);
      },
      () => setIsLocating(false)
    );
  };

  const onSubmit = async (data) => {
    setSubmitStatus('submitting');
    try {
      await postIncident(data);
      setSubmitStatus('success');
      reset();
    } catch (error) {
      setSubmitStatus('error');
    }
  };

  return (
    <div className="grow container mx-auto p-8">
      <h1 className="text-4xl font-bold text-center mb-8">Report an Incident</h1>
      <div className="max-w-2xl mx-auto bg-white rounded-lg shadow-xl p-8">
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
          <div>
            <label htmlFor="location" className="block text-sm font-medium text-gray-700">Location / Address</label>
            <div className="mt-1 flex rounded-md shadow-sm">
              <input id="location" type="text" {...register("location", { required: true })} className="flex-1 block w-full px-3 py-2 border border-gray-300 rounded-none rounded-l-md" />
              <button type="button" onClick={handleGetLocation} disabled={isLocating} className="inline-flex items-center px-3 py-2 border border-l-0 border-gray-300 bg-gray-50 text-sm">
                {isLocating ? '...' : <MapPin className="h-5 w-5" />}
              </button>
            </div>
          </div>
          <div>
            <label htmlFor="animalType" className="block text-sm font-medium text-gray-700">Type of Animal</label>
            <select id="animalType" {...register("animalType", { required: true })} className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm">
              <option value="dog">Dog</option><option value="cat">Cat</option><option value="monkey">Monkey</option><option value="other">Other</option>
            </select>
          </div>
          <div>
            <label htmlFor="description" className="block text-sm font-medium text-gray-700">Incident Description</label>
            <textarea id="description" rows="4" {...register("description", { required: true })} className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm"></textarea>
          </div>
          <div>
            <button type="submit" disabled={submitStatus === 'submitting'} className="w-full flex justify-center py-3 px-4 border rounded-md shadow-sm text-white bg-blue-600 hover:bg-blue-700 disabled:bg-blue-300">
              {submitStatus === 'submitting' ? 'Submitting...' : 'Submit Report'}
            </button>
            {submitStatus === 'success' && <p className="text-green-600 mt-2 text-center">Report submitted successfully!</p>}
            {submitStatus === 'error' && <p className="text-red-600 mt-2 text-center">Failed to submit. Please try again.</p>}
          </div>
        </form>
      </div>
    </div>
  );
};
export default ReportIncidentPage;