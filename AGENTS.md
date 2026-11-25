# Project architecture

- Keep payment-provider calls and payment-state reconciliation in a server-only helper, so secret credentials and captured-payment checks never enter browser bundles.