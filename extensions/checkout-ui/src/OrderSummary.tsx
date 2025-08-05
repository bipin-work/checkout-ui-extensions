import {
  reactExtension,
  useTotalAmount,
  BlockStack,
  Heading,
  InlineStack,
  TextBlock,
  Divider,
} from "@shopify/ui-extensions-react/checkout";
import { formatPrice } from "../utils/format";

const OrderSummary = () => {
  const total = useTotalAmount();
  return (
    <BlockStack>
      <Heading level={2}>Order Summary</Heading>
      {total && (
        <BlockStack>
          <InlineStack>
            <TextBlock emphasis="bold">Total:</TextBlock>
            <TextBlock emphasis="bold">
              {formatPrice(total.amount, total.currencyCode)}
            </TextBlock>
          </InlineStack>
        </BlockStack>
      )}
      <Divider />
    </BlockStack>
  );
};
export default reactExtension("purchase.checkout.block.render", () => (
  <OrderSummary />
));
