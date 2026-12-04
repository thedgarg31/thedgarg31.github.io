import { ButtonLink, Container } from "@/components/ui";

export default function NotFound() {
  return (
    <Container className="py-32 text-center">
      <p className="font-mono text-sm text-accent">404</p>
      <h1 className="mt-4 font-display text-5xl text-fg">This page does not exist.</h1>
      <p className="mt-4 text-fg-muted">The link may be out of date.</p>
      <div className="mt-8 flex justify-center gap-3">
        <ButtonLink href="/" variant="primary">Home</ButtonLink>
        <ButtonLink href="/projects/">Projects</ButtonLink>
      </div>
    </Container>
  );
}
