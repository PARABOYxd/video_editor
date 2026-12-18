import Button from "@/components/ui/Button";
import StatusPage from "./StatusPage";

export default function NotFoundView() {
  return (
    <StatusPage
      code="Error 404"
      title={
        <>
          We couldn&apos;t find that page.
        </>
      }
      text="This page doesn't exist, or it has moved."
    >
      <Button href="/" arrow>
        Back to home
      </Button>
      <Button href="/work" variant="link" arrow>
        See the work
      </Button>
      <Button href="/contact" variant="link" arrow>
        Contact us
      </Button>
    </StatusPage>
  );
}
