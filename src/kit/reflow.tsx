import { Component, type ReactNode } from "react";

type Props = {
  trigger: string;
  moveChildren?: boolean;
  children: (capture: (el: HTMLElement | null) => void) => ReactNode;
};
type Snapshot = Array<[HTMLElement, DOMRect]>;
// Capture actual geometry before React commits. Only intrinsic width changes
// and direction swaps need measurements. CSS handles continuous properties.
export class Reflow extends Component<Props, {}, Snapshot | null> {
  private element: HTMLElement | null = null;
  private capture = (node: HTMLElement | null) => {
    this.element = node;
  };
  private running = new Set<Animation>();
  private cancel() {
    this.running.forEach((a) => a.cancel());
    this.running.clear();
  }
  componentWillUnmount() {
    this.cancel();
  }
  getSnapshotBeforeUpdate(prev: Props): Snapshot | null {
    const el = this.element;
    if (
      !el ||
      prev.trigger === this.props.trigger ||
      !el.animate ||
      matchMedia("(prefers-reduced-motion: reduce)").matches
    )
      return null;
    const nodes = this.props.moveChildren
      ? Array.from(el.children).filter(
          (n): n is HTMLElement => n instanceof HTMLElement,
        )
      : [el];
    return nodes.map((n) => [n, n.getBoundingClientRect()]);
  }
  componentDidUpdate(_prev: Props, _state: {}, before: Snapshot | null) {
    if (!before || !this.element) return;
    this.cancel();
    const style = getComputedStyle(this.element);
    // Minifiers may rewrite milliseconds as seconds.
    const time = style.getPropertyValue("--roots-duration-layout").trim();
    const duration = Math.round(
      parseFloat(time) * (time.endsWith("ms") ? 1 : 1000),
    );
    const easing = style.getPropertyValue("--roots-ease-layout").trim();
    if (!duration || !easing) return;
    const after = before.map(([n]) => n.getBoundingClientRect());
    before.forEach(([node, rect], i) => {
      if (!node.isConnected || !rect.width || !after[i].width) return;
      let frames: Keyframe[];
      if (this.props.moveChildren) {
        const x = Math.round(rect.left - after[i].left),
          y = Math.round(rect.top - after[i].top);
        const w = Math.round(rect.width),
          end = Math.round(after[i].width);
        if (!x && !y && w === end) return;
        frames = [
          { translate: x + "px " + y + "px", width: w + "px" },
          { translate: "0px 0px", width: end + "px" },
        ];
      } else {
        const w = Math.round(rect.width),
          end = Math.round(after[i].width);
        if (w === end) return;
        frames = [{ width: w + "px" }, { width: end + "px" }];
      }
      const animation = node.animate(frames, { duration, easing });
      this.running.add(animation);
      animation.onfinish = animation.oncancel = () =>
        this.running.delete(animation);
    });
  }
  render() {
    return this.props.children(this.capture);
  }
}
