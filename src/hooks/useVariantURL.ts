import { useSearchParams } from 'react-router';
import { COLORS, SIZES } from '../data/productData';

interface UseVariantURLResult {
  color: string;
  size: string;
  setColor: (color: string) => void;
  setSize: (size: string) => void;
  setVariant: (color: string, size: string) => void;
}

export function useVariantURL(): UseVariantURLResult {
  const [searchParams, setSearchParams] = useSearchParams();

  const color = searchParams.get('color') ?? COLORS[0].name;
  const size = searchParams.get('size') ?? 'XS';

  const setColor = (newColor: string) => {
    const params = new URLSearchParams(searchParams);
    params.set('color', newColor);
    setSearchParams(params, { replace: true });
  };

  const setSize = (newSize: string) => {
    const params = new URLSearchParams(searchParams);
    // Validate the size
    if (SIZES.includes(newSize)) {
      params.set('size', newSize);
    } else {
      params.delete('size');
    }
    setSearchParams(params, { replace: true });
  };

  const setVariant = (newColor: string, newSize: string) => {
    const params = new URLSearchParams(searchParams);
    params.set('color', newColor);
    if (newSize) params.set('size', newSize);
    setSearchParams(params, { replace: true });
  };

  return { color, size, setColor, setSize, setVariant };
}
