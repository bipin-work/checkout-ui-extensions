import {
  BlockStack,
  Heading,
  Text,
  TextBlock,
  useShippingAddress,
  reactExtension,
  Divider,
} from "@shopify/ui-extensions-react/checkout";

interface ShippingDetailsProps {}
const ShippingDetails: React.FC<ShippingDetailsProps> = () => {
  const shippingAddress = useShippingAddress();

  return (
    <BlockStack>
      <Heading level={2}>Shipping Details</Heading>
      {shippingAddress ? (
        <BlockStack>
          <Text>
            <TextBlock emphasis="bold">Name:</TextBlock> {shippingAddress.name}
          </Text>
          <Text>
            <TextBlock emphasis="bold">Address:</TextBlock>{" "}
            {shippingAddress.address1} {shippingAddress.address2}
          </Text>
          <Text>
            <TextBlock emphasis="bold">City:</TextBlock> {shippingAddress.city}
          </Text>
          <Text>
            <TextBlock emphasis="bold">Country:</TextBlock>{" "}
            {shippingAddress.countryCode}
          </Text>
          <Text>
            <TextBlock emphasis="bold">Postal Code:</TextBlock>{" "}
            {shippingAddress.zip}
          </Text>
        </BlockStack>
      ) : (
        <Text>Shipping address not yet entered.</Text>
      )}
      <Divider />
    </BlockStack>
  );
};
export default reactExtension(
  "purchase.checkout.delivery-address.render-after",
  () => <ShippingDetails />
);
