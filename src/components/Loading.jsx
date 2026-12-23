import { useSelector } from 'react-redux';

function Loading() {
  const loadingBar = useSelector((state) => state.loadingBar);

  return (
    <div className="loading">
      {loadingBar.default > 0 && (
        <div style={{ backgroundColor: 'red', height: '8px', width: '100%' }} />
      )}
    </div>
  );
}

export default Loading;
