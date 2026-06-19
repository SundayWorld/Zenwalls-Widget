// Stub module for react-native-reanimated
// Prevents "Unable to resolve module" errors in preview environments
// where native dependencies cannot be installed.

const { Animated: RNAnimated } = require("react-native");

const noop = () => {};
const identity = (x) => x;

const withTiming = (toValue) => toValue;
const withSpring = (toValue) => toValue;
const withRepeat = (animation) => animation;
const withDelay = (_delay, animation) => animation;
const withSequence = (...animations) => animations[animations.length - 1];

const useSharedValue = (initial) => ({ value: initial });
const useAnimatedStyle = () => ({});
const useAnimatedRef = () => ({ current: null });
const useDerivedValue = (fn) => ({ value: fn() });
const useAnimatedProps = () => ({});
const useFrameCallback = () => ({ setActive: noop, currentFrameTimestamp: 0 });
const useReducedMotion = () => false;

const runOnJS = (fn) => fn;
const runOnUI = (fn) => fn;
const cancelAnimation = noop;
const measure = () => ({ width: 0, height: 0, x: 0, y: 0, pageX: 0, pageY: 0 });

const interpolate = (_value, _inputRange, outputRange) => outputRange[0];
const interpolateColor = (_value, _inputRange, outputRange) => outputRange[0];

const Extrapolation = {
  CLAMP: "clamp",
  EXTEND: "extend",
  IDENTITY: "identity",
};

const ReduceMotion = {
  System: "system",
  Always: "always",
  Never: "never",
};

const createAnimatedPropAdapter = () => null;
const defineAnimation = () => ({});
const makeMutable = (initial) => ({ value: initial });
const isSharedValue = () => false;
const isReanimated3 = () => false;

const Animated = RNAnimated;

module.exports = {
  default: Animated,
  Animated,
  useSharedValue,
  useAnimatedStyle,
  useAnimatedRef,
  useDerivedValue,
  useAnimatedProps,
  useFrameCallback,
  useReducedMotion,
  withTiming,
  withSpring,
  withRepeat,
  withDelay,
  withSequence,
  runOnJS,
  runOnUI,
  cancelAnimation,
  measure,
  interpolate,
  interpolateColor,
  Extrapolation,
  ReduceMotion,
  createAnimatedPropAdapter,
  defineAnimation,
  makeMutable,
  isSharedValue,
  isReanimated3,
};
