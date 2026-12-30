import { formatPrice } from "./catalogue";
import { SHIPPING_AREA, SHIPPING_CENTS } from "./config";

export const formatShipping = () =>
  `${formatPrice(SHIPPING_CENTS)} within ${SHIPPING_AREA}`;
