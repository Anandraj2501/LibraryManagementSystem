// utils/asyncHandler.js
const asyncHandler = (fn) => (req, res, next) =>
  Promise.resolve(fn(req, res, next)).catch(next)

const asyncHandlersec = function (fn){
    return function(req,res,next){
        return Promise.resolve(fn(req,res,next)).catch(next);
    }
}
export default asyncHandler; 