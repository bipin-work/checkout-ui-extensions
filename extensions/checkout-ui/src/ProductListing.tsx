import {
  useCartLines,
  BlockStack,
  InlineStack,
  Heading,
  Image,
  Text,
  reactExtension,
} from "@shopify/ui-extensions-react/checkout";
import { formatPrice } from "../utils/format";

interface ProductListingProps {}
const ProductListing: React.FC<ProductListingProps> = () => {
  const cartLines = useCartLines();

  return (
    <BlockStack>
      <Heading level={2}>Products :D </Heading>
      {cartLines.length > 0 ? (
        cartLines.map((line) => (
          <InlineStack key={line.id} spacing="base" blockAlignment="center">
            {line.merchandise.image && (
              <Image
                source={line.merchandise.image.url}
                fit="cover"
                border="base"
                borderRadius="base"
                loading="lazy"
              />
            )}

            <BlockStack>
              <Text size="medium" emphasis="bold">
                {line.merchandise.title}
              </Text>
              <Text>Quantity: {line.quantity}</Text>
              <Text>
                Price:{" "}
                {formatPrice(
                  line.cost.totalAmount.amount,
                  line.cost.totalAmount.currencyCode
                )}
              </Text>
            </BlockStack>
          </InlineStack>
        ))
      ) : (
        <Text>Your cart is empty.</Text>
      )}
    </BlockStack>
  );
};
export const ProductList = reactExtension(
  "purchase.checkout.cart-line-list.render-after",
  () => <ProductListing />
);
