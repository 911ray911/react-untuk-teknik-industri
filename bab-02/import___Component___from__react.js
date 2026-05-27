import { Component } from 'react';

class ErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, error };
  }

  componentDidCatch(error, info) {
    console.error('Error Boundary:', error, info);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="panel-error">
          <h3>Komponen Gagal Dimuat</h3>
          <p>{this.state.error?.message}</p>
          <button onClick={() =>
            this.setState({ hasError: false })}>
            Coba Lagi
          </button>
        </div>
      );
    }
    return this.props.children;
  }
}

// Penggunaan:
<ErrorBoundary>
  <GrafikTrenOEE data={dataOEE} />
</ErrorBoundary>
