(()=>{


/*
MIT License

Copyright (c) 2019 Userflow, Inc. (https://userflow.com)

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
*/
function loadOriginal(window,document,navigator,CustomEvent,console){
                                        

/**
 * Returns `es2020` if the browser supports ES2020 features, `legacy` otherwise.
 *
 * It would be better to detect features, but there's no way to test e.g. if
 * dynamic imports are available in containing apps that may prevent `eval` via
 * their Content-Security-Policy.
 *
 * It's important that we don't mistake a legacy browser as es2020 (since that
 * may cause us to run an incompatible version), but it's okay to mistake an
 * es2020-capable browser and serve them the legacy version.
 *
 * The browser version numbers are based off of caniuse.com data of browsers
 * supporting ALL of the the following features:
 * - https://caniuse.com/es6-module-dynamic-import
 * - https://caniuse.com/mdn-javascript_operators_nullish_coalescing
 * - https://caniuse.com/mdn-javascript_operators_optional_chaining
 * - https://caniuse.com/bigint
 * - https://caniuse.com/mdn-javascript_builtins_promise_allsettled
 * - https://caniuse.com/mdn-javascript_builtins_globalthis
 * - https://caniuse.com/mdn-javascript_builtins_string_matchall
 */
function detectBrowserTarget(agent        )                {
  var options                             = [
    // Edge. Can contain "Chrome", so must come before Chrome.
    [/Edg\//, /Edg\/(\d+)/, 80],
    // Opera. Can contain "Chrome", so must come before Chrome
    [/OPR\//, /OPR\/(\d+)/, 67],
    // Chrome. Can contain "Safari", so must come before Safari.
    [/Chrome\//, /Chrome\/(\d+)/, 80],
    // Chrome on iOS. Can contain "Safari", so must come before Safari.
    // I'm not sure exactly what the engine driving Chrome iOS is, but assuming
    // it's based on iOS Safari, which hit v14 (that's es2020 compatible) on
    // September 16, 2020, and CriOS apparently hit v100 in April 11, 2022, we
    // just go with 100.
    [/CriOS\//, /CriOS\/(\d+)/, 100],
    // Safari
    [/Safari\//, /Version\/(\d+)/, 14],
    // Firefox
    [/Firefox\//, /Firefox\/(\d+)/, 74]
  ]
  for (var i = 0; i < options.length; i++) {
    var option = options[i]
    var browserRegExp = option[0]
    var versionRegExp = option[1]
    var minVersion = option[2]
    if (!agent.match(browserRegExp)) {
      // No this browser
      continue
    }
    // Must be this browser, so version has to be found and be greater than
    // minVersion, otherwise we'll fall back to `legacy`.
    var versionMatch = agent.match(new RegExp(versionRegExp))
    if (versionMatch) {
      var version = parseInt(versionMatch[1], 10)
      if (version >= minVersion) {
        return 'es2020'
      }
    }
    break
  }
  return 'legacy'
}

                                              


// `userflow` lives on the `window` object
                                             
                     

                                                
                                                       

                                           
                                 
 

// userflow.js API
                           
                   

                           

                               

             
                   
                            
                          
                    

                      
                            
                          
                    

                                                                               

          
                    
                            
                       
                    

                                                                             

        
                 
                                 
                       
                  

                             

                                                                  

     
                                    
     
                                                                      

     
                                    
     
                                                                      

                             

     
                                     
     
                                  

                                   

                                

                                 

                                  

                                                            

                                                          

                   

                     

                                                    
                                                                 

                                                    
                                                                  

                                                                  

                      
                        
                                      
         

                                                                         

                                                                 

                                                                               

                                                            

                              
                          
                          
         

                                                           

                                                             

                                                                               

                      

                                         

                                                      

                                                              

                                         

                                                                    

                       

                           
 

// Helper types for userflow.js API
                             
                                                          
 

                                                                    
                                                                   

                           
                              
                                   
                       
                            
                                 
                                  
                                 
                               
 

                                                                              

                               
                    
 

                               
                    
                         
 

                                  
                                                               
 

                                
                              
                               
 

                               
                    
 

                               
                
 

                                      
                 
                       
                                       
                                 
 

                         
              
                
                 
               
 

                                                             

                                                  

                    
                     
                          
 

// If window.userflow has not been initalized yet, then stub all its methods, so
// it can be used immediately, and load the Userflow.js script from CDN.
// Support importing userflow.js with server-side rendering by attaching to an
// empty object instead of `window`.
var w                     = typeof window === 'undefined' ? ({}       ) : window
var userflow = w.userflow
var history = w.history

function overrideHistoryMethods(method            , eventName        ) {
  return function () {
    var event = new CustomEvent(eventName)
    var args = Array.prototype.slice.call(arguments)
    var ret = method.apply(history, args       )
    w.dispatchEvent(event)
    return ret
  }
}

// patch the history API's
// pushState method to emit userflow:pushstate and
// replaceState method to emit userflow:replacestate
if (history) {
  // indicates if the history API's pushState and replaceState are patched with custom event emitters
  w.__userflowStatePatched = true

  var originalPushState = history.pushState
  var originalReplaceState = history.replaceState

  history.pushState = overrideHistoryMethods(
    originalPushState       ,
    'userflow:pushstate'
  )
  history.replaceState = overrideHistoryMethods(
    originalReplaceState       ,
    'userflow:replacestate'
  )
}

if (!userflow) {
  //
  var urlPrefix = 'https://js.userflow.com/'

  // Initialize as an empty object (methods will be stubbed below)
  var loadPromise                       = null
  userflow = w.userflow = {
    _stubbed: true,
    // Helper to inject the proper Userflow.js script/module into the document
    load: function ()                {
      // Make sure we only load Userflow.js once
      if (!loadPromise) {
        loadPromise = new Promise(function (resolve, reject) {
          var script = document.createElement('script')
          script.async = true
          // Detect if the browser supports es2020
          var envVars = w.USERFLOWJS_ENV_VARS || {}
          var browserTarget =
            envVars.USERFLOWJS_BROWSER_TARGET ||
            detectBrowserTarget(navigator.userAgent)
          if (browserTarget === 'es2020') {
            script.type = 'module'
            script.src =
              envVars.USERFLOWJS_ES2020_URL || urlPrefix + 'es2020/userflow.js'
          } else {
            script.src =
              envVars.USERFLOWJS_LEGACY_URL || urlPrefix + 'legacy/userflow.js'
          }
          script.onload = function () {
            resolve()
          }
          script.onerror = function () {
            document.head.removeChild(script)
            loadPromise = null
            var e = new Error('Could not load Userflow.js')
            console.warn(e.message)
            reject(e)
          }
          document.head.appendChild(script)
        })
      }
      return loadPromise
    }
  }            

  // Initialize the queue, which will be flushed by Userflow.js when it loads
  var q = (w.USERFLOWJS_QUEUE = w.USERFLOWJS_QUEUE || [])

  /**
   * Helper to stub void-returning methods that should be queued
   */
  var stubVoid = function (
    // eslint-disable-next-line es5/no-rest-parameters
    method                                                     
  ) {
    userflow [method] = function () {
      var args = Array.prototype.slice.call(arguments)
      userflow .load()
      q.push([method, null, args])
    }       
  }

  // Helper to stub promise-returning methods that should be queued
  var stubPromise = function (
    // eslint-disable-next-line es5/no-rest-parameters
    method                                                              
  ) {
    userflow [method] = function () {
      var args = Array.prototype.slice.call(arguments)
      userflow .load()
      var deferred          
      var promise = new Promise      (function (resolve, reject) {
        deferred = {resolve: resolve, reject: reject}
      })
      q.push([method, deferred , args])
      return promise
    }       
  }

  // Helper to stub methods that MUST return a value synchronously, and
  // therefore must support using a default callback until Userflow.js is
  // loaded.
  var stubDefault = function (
    method                                      ,
    returnValue     
  ) {
    userflow [method] = function () {
      return returnValue
    }
  }

  // Methods that return void and should be queued
  stubVoid('_setTargetEnv')
  stubVoid('closeResourceCenter')
  stubVoid('disableEvalJs')
  stubVoid('init')
  stubVoid('off')
  stubVoid('on')
  stubVoid('prepareAudio')
  stubVoid('registerCustomInput')
  stubVoid('remount')
  stubVoid('reset')
  stubVoid('setBaseZIndex')
  stubVoid('setCustomInputSelector')
  stubVoid('setCustomNavigate')
  stubVoid('setCustomScrollIntoView')
  stubVoid('setInferenceAttributeFilter')
  stubVoid('setInferenceAttributeNames')
  stubVoid('setInferenceClassNameFilter')
  stubVoid('setResourceCenterLauncherHidden')
  stubVoid('setScrollPadding')
  stubVoid('setServerEndpoint')
  stubVoid('setShadowDomEnabled')
  stubVoid('setPageTrackingDisabled')
  stubVoid('setUrlFilter')
  stubVoid('setLinkUrlDecorator')
  stubVoid('openResourceCenter')
  stubVoid('toggleResourceCenter')

  // Methods that return promises and should be queued
  stubPromise('endAll')
  stubPromise('endAllFlows') // deprecated
  stubPromise('endChecklist')
  stubPromise('group')
  stubPromise('identify')
  stubPromise('identifyAnonymous')
  stubPromise('start')
  stubPromise('startFlow') // deprecated
  stubPromise('startWalk') // deprecated
  stubPromise('track')
  stubPromise('updateGroup')
  stubPromise('updateUser')
  stubPromise('debugger')

  // Methods that synchronously return and can be stubbed with default return
  // values and are not queued
  stubDefault('getResourceCenterState', null)
  stubDefault('isIdentified', false)
}

return userflow 

}
function loadGuarded(window,document,navigator,CustomEvent,console){
                                        

/**
 * Returns `es2020` if the browser supports ES2020 features, `legacy` otherwise.
 *
 * It would be better to detect features, but there's no way to test e.g. if
 * dynamic imports are available in containing apps that may prevent `eval` via
 * their Content-Security-Policy.
 *
 * It's important that we don't mistake a legacy browser as es2020 (since that
 * may cause us to run an incompatible version), but it's okay to mistake an
 * es2020-capable browser and serve them the legacy version.
 *
 * The browser version numbers are based off of caniuse.com data of browsers
 * supporting ALL of the the following features:
 * - https://caniuse.com/es6-module-dynamic-import
 * - https://caniuse.com/mdn-javascript_operators_nullish_coalescing
 * - https://caniuse.com/mdn-javascript_operators_optional_chaining
 * - https://caniuse.com/bigint
 * - https://caniuse.com/mdn-javascript_builtins_promise_allsettled
 * - https://caniuse.com/mdn-javascript_builtins_globalthis
 * - https://caniuse.com/mdn-javascript_builtins_string_matchall
 */
function detectBrowserTarget(agent        )                {
  var options                             = [
    // Edge. Can contain "Chrome", so must come before Chrome.
    [/Edg\//, /Edg\/(\d+)/, 80],
    // Opera. Can contain "Chrome", so must come before Chrome
    [/OPR\//, /OPR\/(\d+)/, 67],
    // Chrome. Can contain "Safari", so must come before Safari.
    [/Chrome\//, /Chrome\/(\d+)/, 80],
    // Chrome on iOS. Can contain "Safari", so must come before Safari.
    // I'm not sure exactly what the engine driving Chrome iOS is, but assuming
    // it's based on iOS Safari, which hit v14 (that's es2020 compatible) on
    // September 16, 2020, and CriOS apparently hit v100 in April 11, 2022, we
    // just go with 100.
    [/CriOS\//, /CriOS\/(\d+)/, 100],
    // Safari
    [/Safari\//, /Version\/(\d+)/, 14],
    // Firefox
    [/Firefox\//, /Firefox\/(\d+)/, 74]
  ]
  for (var i = 0; i < options.length; i++) {
    var option = options[i]
    var browserRegExp = option[0]
    var versionRegExp = option[1]
    var minVersion = option[2]
    if (!agent.match(browserRegExp)) {
      // No this browser
      continue
    }
    // Must be this browser, so version has to be found and be greater than
    // minVersion, otherwise we'll fall back to `legacy`.
    var versionMatch = agent.match(new RegExp(versionRegExp))
    if (versionMatch) {
      var version = parseInt(versionMatch[1], 10)
      if (version >= minVersion) {
        return 'es2020'
      }
    }
    break
  }
  return 'legacy'
}

                                              


// `userflow` lives on the `window` object
                                             
                     

                                                
                                                       

                                           
                                 
 

// userflow.js API
                           
                   

                           

                               

             
                   
                            
                          
                    

                      
                            
                          
                    

                                                                               

          
                    
                            
                       
                    

                                                                             

        
                 
                                 
                       
                  

                             

                                                                  

     
                                    
     
                                                                      

     
                                    
     
                                                                      

                             

     
                                     
     
                                  

                                   

                                

                                 

                                  

                                                            

                                                          

                   

                     

                                                    
                                                                 

                                                    
                                                                  

                                                                  

                      
                        
                                      
         

                                                                         

                                                                 

                                                                               

                                                            

                              
                          
                          
         

                                                           

                                                             

                                                                               

                      

                                         

                                                      

                                                              

                                         

                                                                    

                       

                           
 

// Helper types for userflow.js API
                             
                                                          
 

                                                                    
                                                                   

                           
                              
                                   
                       
                            
                                 
                                  
                                 
                               
 

                                                                              

                               
                    
 

                               
                    
                         
 

                                  
                                                               
 

                                
                              
                               
 

                               
                    
 

                               
                
 

                                      
                 
                       
                                       
                                 
 

                         
              
                
                 
               
 

                                                             

                                                  

                    
                     
                          
 

// If window.userflow has not been initalized yet, then stub all its methods, so
// it can be used immediately, and load the Userflow.js script from CDN.
// Support importing userflow.js with server-side rendering by attaching to an
// empty object instead of `window`.
var w                     = typeof window === 'undefined' ? ({}       ) : window
var userflow = w.userflow
var history = w.history

function overrideHistoryMethods(method            , eventName        ) {
  return function () {
    var event = new CustomEvent(eventName)
    var args = Array.prototype.slice.call(arguments)
    var ret = method.apply(history, args       )
    w.dispatchEvent(event)
    return ret
  }
}

// patch the history API's
// pushState method to emit userflow:pushstate and
// replaceState method to emit userflow:replacestate
if (history && !w.__userflowStatePatched) {
  // indicates if the history API's pushState and replaceState are patched with custom event emitters
  w.__userflowStatePatched = true

  var originalPushState = history.pushState
  var originalReplaceState = history.replaceState

  history.pushState = overrideHistoryMethods(
    originalPushState       ,
    'userflow:pushstate'
  )
  history.replaceState = overrideHistoryMethods(
    originalReplaceState       ,
    'userflow:replacestate'
  )
}

if (!userflow) {
  //
  var urlPrefix = 'https://js.userflow.com/'

  // Initialize as an empty object (methods will be stubbed below)
  var loadPromise                       = null
  userflow = w.userflow = {
    _stubbed: true,
    // Helper to inject the proper Userflow.js script/module into the document
    load: function ()                {
      // Make sure we only load Userflow.js once
      if (!loadPromise) {
        loadPromise = new Promise(function (resolve, reject) {
          var script = document.createElement('script')
          script.async = true
          // Detect if the browser supports es2020
          var envVars = w.USERFLOWJS_ENV_VARS || {}
          var browserTarget =
            envVars.USERFLOWJS_BROWSER_TARGET ||
            detectBrowserTarget(navigator.userAgent)
          if (browserTarget === 'es2020') {
            script.type = 'module'
            script.src =
              envVars.USERFLOWJS_ES2020_URL || urlPrefix + 'es2020/userflow.js'
          } else {
            script.src =
              envVars.USERFLOWJS_LEGACY_URL || urlPrefix + 'legacy/userflow.js'
          }
          script.onload = function () {
            resolve()
          }
          script.onerror = function () {
            document.head.removeChild(script)
            loadPromise = null
            var e = new Error('Could not load Userflow.js')
            console.warn(e.message)
            reject(e)
          }
          document.head.appendChild(script)
        })
      }
      return loadPromise
    }
  }            

  // Initialize the queue, which will be flushed by Userflow.js when it loads
  var q = (w.USERFLOWJS_QUEUE = w.USERFLOWJS_QUEUE || [])

  /**
   * Helper to stub void-returning methods that should be queued
   */
  var stubVoid = function (
    // eslint-disable-next-line es5/no-rest-parameters
    method                                                     
  ) {
    userflow [method] = function () {
      var args = Array.prototype.slice.call(arguments)
      userflow .load()
      q.push([method, null, args])
    }       
  }

  // Helper to stub promise-returning methods that should be queued
  var stubPromise = function (
    // eslint-disable-next-line es5/no-rest-parameters
    method                                                              
  ) {
    userflow [method] = function () {
      var args = Array.prototype.slice.call(arguments)
      userflow .load()
      var deferred          
      var promise = new Promise      (function (resolve, reject) {
        deferred = {resolve: resolve, reject: reject}
      })
      q.push([method, deferred , args])
      return promise
    }       
  }

  // Helper to stub methods that MUST return a value synchronously, and
  // therefore must support using a default callback until Userflow.js is
  // loaded.
  var stubDefault = function (
    method                                      ,
    returnValue     
  ) {
    userflow [method] = function () {
      return returnValue
    }
  }

  // Methods that return void and should be queued
  stubVoid('_setTargetEnv')
  stubVoid('closeResourceCenter')
  stubVoid('disableEvalJs')
  stubVoid('init')
  stubVoid('off')
  stubVoid('on')
  stubVoid('prepareAudio')
  stubVoid('registerCustomInput')
  stubVoid('remount')
  stubVoid('reset')
  stubVoid('setBaseZIndex')
  stubVoid('setCustomInputSelector')
  stubVoid('setCustomNavigate')
  stubVoid('setCustomScrollIntoView')
  stubVoid('setInferenceAttributeFilter')
  stubVoid('setInferenceAttributeNames')
  stubVoid('setInferenceClassNameFilter')
  stubVoid('setResourceCenterLauncherHidden')
  stubVoid('setScrollPadding')
  stubVoid('setServerEndpoint')
  stubVoid('setShadowDomEnabled')
  stubVoid('setPageTrackingDisabled')
  stubVoid('setUrlFilter')
  stubVoid('setLinkUrlDecorator')
  stubVoid('openResourceCenter')
  stubVoid('toggleResourceCenter')

  // Methods that return promises and should be queued
  stubPromise('endAll')
  stubPromise('endAllFlows') // deprecated
  stubPromise('endChecklist')
  stubPromise('group')
  stubPromise('identify')
  stubPromise('identifyAnonymous')
  stubPromise('start')
  stubPromise('startFlow') // deprecated
  stubPromise('startWalk') // deprecated
  stubPromise('track')
  stubPromise('updateGroup')
  stubPromise('updateUser')
  stubPromise('debugger')

  // Methods that synchronously return and can be stubbed with default return
  // values and are not queued
  stubDefault('getResourceCenterState', null)
  stubDefault('isIdentified', false)
}

return userflow 

}
// Optional app-side policy for disposable analytics on one authenticated page.
// Nothing here changes Userflow.js or reads its private queue.
            
                       
                                    
               
 
              
               
                  
                                               
 
const browserClock        = {
  now: () => performance.now(),
  random: Math.random,
  after(ms, fn) {
    const timer = setTimeout(fn, ms)
    return () => clearTimeout(timer)
  }
}
                                                                                               
                                                                             
                                                                           
const policy = {
  capacity: 64, ttlMs: 2000, deadlineMs: 5000, attempts: 3,
  retryBaseMs: 250, concurrency: 4, drainIntervalMs: 16, trackTimeoutMs: 5000
}         

function createTelemetry(
  sdk     ,
  // Set config, call init once and return identify() immediately. No delayed side effects.
  identify                     ,
  clock        = browserClock,
  profile                     = 'short'
) {
  let phase        = 'loading'
  let attempts = 0, highWater = 0, resetErrors = 0
  let initialized = false
  let cancelRetry                          
  let cancelPump                          
  const queue         = []
  const inFlight = new Map                  ()
  const start = clock.now()
  const cancelDeadline = clock.after(policy.deadlineMs, () => stop('unavailable'))

  function stop(reason                          ) {
    if (phase === 'closed' || (phase === 'unavailable' && reason === 'unavailable')) return
    const shouldReset = initialized && (reason === 'closed' || phase === 'identifying')
    phase = reason
    cancelDeadline()
    cancelRetry?.()
    cancelPump?.()
    for (const item of queue.splice(0)) item.settle(reason)
    // The SDK might have accepted the call. Do not retry an ambiguous result.
    for (const [item, cancel] of inFlight) {
      cancel()
      item.settle('unknown')
    }
    inFlight.clear()
    if (shouldReset) {
      initialized = false
      try { sdk.reset() } catch { resetErrors++ }
    }
  }

  function expire() {
    const cut = clock.now() - policy.ttlMs
    while (queue.length && queue[0].born <= cut) queue.shift() .settle('expired')
  }
  function schedule() {
    if (phase !== 'ready' || cancelPump || !queue.length || inFlight.size >= policy.concurrency) return
    cancelPump = clock.after(policy.drainIntervalMs, () => {
      cancelPump = undefined
      pump()
    })
  }
  function dispatch(item      ) {
    const cancel = clock.after(policy.trackTimeoutMs, () => stop('unavailable'))
    inFlight.set(item, cancel)
    function finish(outcome         ) {
      if (!inFlight.delete(item)) return
      cancel()
      item.settle(outcome)
      schedule()
    }
    try {
      sdk.track(item.name).then(() => finish('ok'), () => finish('unknown'))
    } catch { finish('unknown') }
  }
  function pump() {
    expire()
    const slots = policy.concurrency - inFlight.size
    for (let i = 0; phase === 'ready' && i < slots && queue.length; i++) {
      dispatch(queue.shift() )
    }
    schedule()
  }

  async function begin() {
    if (phase !== 'loading') return
    if (clock.now() - start >= policy.deadlineMs) return stop('unavailable')
    attempts++
    try {
      await sdk.load()
    } catch {
      if (phase !== 'loading') return
      if (attempts >= policy.attempts) return stop('unavailable')
      // Equal jitter, retry only explicit loader failures. A hung load has one deadline.
      const base = profile === 'spread' ? 600 : policy.retryBaseMs
      const delay = base * 2 ** (attempts - 1)
      cancelRetry = clock.after(Math.floor(delay * (1 + clock.random()) / 2), begin)
      return
    }
    if (phase !== 'loading') return
    if (clock.now() - start >= policy.deadlineMs) return stop('unavailable')
    phase = 'identifying'
    initialized = true
    try { await identify() } catch { return stop('unavailable') }
    if (phase !== 'identifying') return
    if (clock.now() - start >= policy.deadlineMs) return stop('unavailable')
    cancelDeadline()
    phase = 'ready'
    pump()
  }

  function record(name        )                   {
    if (phase === 'closed' || phase === 'unavailable') return Promise.resolve(phase)
    // Keep only short event names, no user attributes or arbitrary payloads.
    if (typeof name !== 'string' || !/^[a-z][a-z0-9_]{0,63}$/.test(name)) return Promise.resolve('invalid')
    expire()
    const depth = queue.length + inFlight.size
    if (depth >= policy.capacity) return Promise.resolve('overflow')
    highWater = Math.max(highWater, depth + 1)
    return new Promise         (settle => {
      const item = { name, born: clock.now(), settle }
      if (phase === 'ready' && !queue.length && inFlight.size < policy.concurrency) dispatch(item)
      else { queue.push(item); schedule() }
    })
  }

  void begin()
  return {
    record,
    close: () => stop('closed'),
    snapshot: () => ({ phase, attempts, highWater, waiting: queue.length, active: inFlight.size, resetErrors })
  }
}

// No external requests. Deterministic scheduler. At most one loader insertion
// pending at once. Promise chains are drained between simulated turns.
function scheduler(seed = 19) {
  let t = 0, seq = 0
  const jobs = []
  const clock = {
    now: () => t,
    random() {
      seed = (Math.imul(1664525, seed) + 1013904223) >>> 0
      return seed / 4294967296
    },
    after(ms, fn) {
      const item = {at: t + ms, fn, id: ++seq, live: true}
      jobs.push(item)
      return () => { item.live = false }
    },
    async advance(until) {
      if (until < t) throw Error('Clock ran backwards')
      for (;;) {
        for (let i = 0; i < 10; i++) await Promise.resolve()
        jobs.sort((a,b) => a.at - b.at || a.id - b.id)
        if (!jobs.length || jobs[0].at > until) break
        const job = jobs.shift()
        t = job.at
        if (job.live) job.fn()
      }
      t = until
    }
  }
  return clock
}

function setup(clock, config = {}) {
  const w = {}, attempts = [], warnings = [], called = [], scriptErrors = []
  let active = 0, maxActive = 0, didIdentify = false
  const log = action => called.push([clock.now(), action])
  // Minimal successful hand-off stub for exercising the *adapter* only.
  // We do not emulate the private runtime draining its own queue.
  function handoff() {
    Object.assign(w.userflow, {
      init() {log('init')},
      reset() {log('reset'); didIdentify = false},
      identify() {
        log('identify')
        return new Promise((resolve,reject) => clock.after(config.identityMs ?? 20, () => {
          if (config.failIdentity) return reject(Error('Identity unavailable'))
          didIdentify = true
          log('identified')
          resolve()
        }))
      },
      track(name) {
        if (!didIdentify) log('before_identity')
        log(name)
        maxActive = Math.max(maxActive, ++active)
        return new Promise((resolve, reject) => {
          if (config.hangTrack) return
          clock.after(config.trackMs ?? 5, () => {
            active--
            if (config.failTrack) reject(Error('Unknown outcome'))
            else resolve()
          })
        })
      }
    })
  }
  const document = {
    createElement(tag) {
      if (tag !== 'script') throw Error('Unexpected element')
      return {}
    },
    head: {
      appendChild(script) {
        const index = attempts.push(clock.now())
        // Observe the loader's shared rejection without altering any SDK call result.
        clock.after(0, () => w.userflow.load().catch(e => scriptErrors.push(e.message)))
        if (config.hang) return
        clock.after(config.latency ?? 100, () => {
          if (config.downUntil !== undefined ? attempts[index-1] < config.downUntil : index <= (config.failures ?? Infinity)) script.onerror()
          else { handoff(); script.onload() }
        })
      },
      removeChild() {}
    }
  }
  const sdk = loadOriginal(w,document,{userAgent:'Chrome/130'},CustomEvent,{warn: msg => warnings.push(msg)})
  return {
    w, sdk, attempts, warnings, scriptErrors, called, maxActive: () => maxActive,
    identify() { sdk.init('local-example'); return sdk.identify('synthetic-user') }
  }
}

async function simulate(mode, options = {}) {
  const {count = 1000, span = 10000, seed = 19} = options
  if (mode === 'direct' && (options.downUntil !== undefined || options.failures !== undefined)) {
    throw Error('Direct comparison stops at the loader boundary. No runtime flush is modeled.')
  }
  const clock = scheduler(seed)
  const ctx = setup(clock, options)
  const {sdk,w,attempts,identify,called} = ctx
  const outcomes = {}
  const countResult = key => { outcomes[key] = (outcomes[key] || 0) + 1 }
  let gate, ready = false, peak = 0, controlPending = 0
  const series = []
  if (mode === 'direct') {
    controlPending++
    identify().then(() => controlPending--, () => controlPending--)
  } else if (mode === 'loadFirst') {
    // Example consumer policy: ignore pre-ready telemetry. Not an SDK default.
    sdk.load().then(identify).then(() => ready = true, () => {})
  } else if (mode === 'bounded' || mode === 'retryOnly') {
    gate = createTelemetry(sdk, identify, clock, options.profile)
  } else throw Error('Unknown policy')
  for (let i = 0; i < count; i++) {
    await clock.advance(i * span / count)
    if (mode === 'retryOnly' && gate.snapshot().phase !== 'ready') countResult('notReady')
    else if (gate) gate.record('item_viewed').then(countResult)
    else if (mode === 'loadFirst' && !ready) countResult('notReady')
    else sdk.track('item_viewed').then(() => countResult('ok'), () => countResult('unknown'))
    const depth = gate ? gate.snapshot().waiting + gate.snapshot().active :
      mode === 'direct' ? w.USERFLOWJS_QUEUE.length - 2 : 0
    peak = Math.max(peak, depth)
    if (i % Math.max(1, Math.ceil(count/100)) === 0) series.push([clock.now(),depth,attempts.length])
  }
  await clock.advance(span + 6000)
  const pending = count - Object.values(outcomes).reduce((a,b) => a+b,0)
  series.push([clock.now(),pending,attempts.length])
  return {mode, count, span, attempts, peak, pending, outcomes, controlPending,
    loaderEntries:w.USERFLOWJS_QUEUE.length, maxActive:ctx.maxActive(),
    phase:gate?.snapshot().phase, series, called, errors:ctx.scriptErrors.length}
}

function navigation(loader, copies, op, win) {
  const calls = [], hits = []
  const event = op === 'pushState' ? 'userflow:pushstate' : 'userflow:replacestate'
  const listener = () => hits.push(win.history.state?.n)
  const original = win.history[op]
  win.history[op] = function (...args) {
    calls.push(args[0])
    return original.apply(this, args)
  }
  win.addEventListener(event, listener)
  let first
  for (let i = 0; i < copies; i++) {
    const instance = loader(win, {}, {}, win.CustomEvent || CustomEvent, console)
    if (i === 0) first = instance
    if (first !== instance) throw Error('Unexpected singleton change')
  }
  win.history[op]({n: 42}, '')
  win.removeEventListener(event, listener)
  return {nativeCalls:calls.length, notifications:hits.length, seen:hits}
}

// All clients fail twice. Only the delay distribution changes.
// Both use the same expected backoff (75% of the exponential ceiling).
async function fleet(size = 1000, jitter = true) {
  const bins = new Map()
  for (let i = 1; i <= size; i++) {
    const clock = scheduler(Math.imul(i, 0x9e3779b1))
    if (!jitter) clock.random = () => 0.5
    const ctx = setup(clock, {failures: 2})
    const gate = createTelemetry(ctx.sdk,ctx.identify,clock)
    await clock.advance(2000)
    if (gate.snapshot().phase !== 'ready' || ctx.attempts.length !== 3) throw Error('Expected two retries')
    for (const t of ctx.attempts.slice(1)) {
      const bin = Math.floor(t / 25) * 25
      bins.set(bin, (bins.get(bin) || 0) + 1)
    }
  }
  return {size, jitter, binMs:25, initial:size, retries:size*2, peak:Math.max(...bins.values()),
    bins:Array.from(bins).sort((a,b) => a[0]-b[0])}
}

// Matched virtual clients with no additional calls after page entry.
// The client issues one optional event at t=0. Readiness is an identity stub,
// never a claim about a real guide or end-user activation.
async function sweep(size, profile, downUntil) {
  const times = []
  let early = 0, attempts = 0
  for(let i = 1; i <= size; i++) {
    const clock = scheduler(Math.imul(i,0x9e3779b1))
    const ctx = setup(clock,{downUntil})
    const gate = createTelemetry(ctx.sdk,ctx.identify,clock,profile)
    const result = gate.record('first_view')
    await clock.advance(6000)
    const stamp = ctx.called.find(e=>e[1]==='identified')
    if (stamp) times.push(stamp[0])
    if (await result === 'ok') early++
    attempts += ctx.attempts.length
  }
  times.sort((a,b)=>a-b)
  return {times, size, profile, downUntil, attempts, ready:times.length, early,
    by1100:times.filter(t=>t<=1100).length, by2000:times.filter(t=>t<=2000).length,
    p50:times[Math.ceil(times.length*0.50)-1] ?? null, p95:times[Math.ceil(times.length*0.95)-1] ?? null}
}

const data = {"profiles":[{"size":1000,"profile":"short","downUntil":0,"attempts":1000,"ready":1000,"early":1000,"by1100":1000,"by2000":1000,"p50":120,"p95":120},{"size":1000,"profile":"spread","downUntil":0,"attempts":1000,"ready":1000,"early":1000,"by1100":1000,"by2000":1000,"p50":120,"p95":120},{"size":1000,"profile":"short","downUntil":250,"attempts":2196,"ready":1000,"early":1000,"by1100":1000,"by2000":1000,"p50":432,"p95":886},{"size":1000,"profile":"spread","downUntil":250,"attempts":2000,"ready":1000,"early":1000,"by1100":1000,"by2000":1000,"p50":670,"p95":805},{"size":1000,"profile":"short","downUntil":500,"attempts":3000,"ready":1000,"early":1000,"by1100":1000,"by2000":1000,"p50":882,"p95":1014},{"size":1000,"profile":"spread","downUntil":500,"attempts":2328,"ready":1000,"early":1000,"by1100":672,"by2000":1000,"p50":768,"p95":1779},{"size":1000,"profile":"short","downUntil":750,"attempts":3000,"ready":552,"early":552,"by1100":552,"by2000":552,"p50":938,"p95":1028},{"size":1000,"profile":"spread","downUntil":750,"attempts":3000,"ready":1000,"early":959,"by1100":0,"by2000":960,"p50":1671,"p95":1989},{"size":1000,"profile":"short","downUntil":1000,"attempts":3000,"ready":0,"early":0,"by1100":0,"by2000":0,"p50":null,"p95":null},{"size":1000,"profile":"spread","downUntil":1000,"attempts":3000,"ready":1000,"early":959,"by1100":0,"by2000":960,"p50":1671,"p95":1989},{"size":1000,"profile":"short","downUntil":1500,"attempts":3000,"ready":0,"early":0,"by1100":0,"by2000":0,"p50":null,"p95":null},{"size":1000,"profile":"spread","downUntil":1500,"attempts":3000,"ready":587,"early":546,"by1100":0,"by2000":547,"p50":1794,"p95":2018},{"size":1000,"profile":"short","downUntil":2000,"attempts":3000,"ready":0,"early":0,"by1100":0,"by2000":0,"p50":null,"p95":null},{"size":1000,"profile":"spread","downUntil":2000,"attempts":3000,"ready":0,"early":0,"by1100":0,"by2000":0,"p50":null,"p95":null}],"source":"userflow/userflow.js@5517ad8de8c0a3bce44ebce62ea670e86380e571","node":"v24.24.0","scope":"Public loader, virtual clock, simulated script events and successful runtime. No CDN or backend traffic.","policy":{"capacity":64,"ttlMs":2000,"deadlineMs":5000,"attempts":3,"retryBaseMs":250,"concurrency":4,"drainIntervalMs":16,"trackTimeoutMs":5000},"checks":["Direct calls share one outstanding load. After onerror the next method may start another.","Outage stress includes two separate control calls and 1,000 pending track calls","A never-ending load is not retried in parallel. All local results settle.","Same retries, same readiness, separate contribution from buffering","No extra modeled delay to identity when the first load succeeds","First four calls follow identity. Later calls yield. FIFO submission respects the concurrency cap.","No stale replay after a 2.5 second initial load","Cancel during load, retry wait, identification or dispatch. Late callbacks cannot send buffered work.","Authentication failure aborts tracking and does not retry identify","A load that resolves after the startup budget cannot initialize a stale session","Unknown track outcomes are never retried. A stall stops telemetry without resetting active guidance.","Session without a second app call can recover with a scheduled retry","Retry jitter spreads the same retry budget across time","Independent loader copies. One underlying call, post-change notifications, singleton preserved.","Return value, exception and server-side import behavior survive the guard","Budget sensitivity under the same outage, with longer delays exposing first-event expiry","Short visits can reverse the policy ranking. Unready clients remain in the denominator."],"runs":{"outage":[{"policy":"direct","input":1000,"scripts":100,"attemptsMs":[0,100,200,300],"peakEvents":1000,"pending":1000,"maxActive":0,"identityReadyMs":null,"loaderEntries":1002},{"policy":"loadFirst","input":1000,"scripts":1,"attemptsMs":[0],"peakEvents":0,"pending":0,"notReady":1000,"maxActive":0,"identityReadyMs":null,"loaderEntries":0},{"policy":"bounded","input":1000,"scripts":3,"attemptsMs":[0,255,605],"peakEvents":64,"pending":0,"overflow":7,"unavailable":993,"maxActive":0,"identityReadyMs":null,"loaderEntries":0}],"stall":[{"policy":"direct","input":1000,"scripts":1,"attemptsMs":[0],"peakEvents":1000,"pending":1000,"maxActive":0,"identityReadyMs":null,"loaderEntries":1002},{"policy":"bounded","input":1000,"scripts":1,"attemptsMs":[0],"peakEvents":64,"pending":0,"overflow":308,"expired":128,"unavailable":564,"maxActive":0,"identityReadyMs":null,"loaderEntries":0}],"recovery":[{"policy":"loadFirst","input":20,"scripts":1,"attemptsMs":[0],"peakEvents":0,"pending":0,"notReady":20,"maxActive":0,"identityReadyMs":null,"loaderEntries":0},{"policy":"retryOnly","input":20,"scripts":3,"attemptsMs":[0,255,605],"peakEvents":1,"pending":0,"notReady":2,"ok":18,"maxActive":1,"identityReadyMs":725,"loaderEntries":0},{"policy":"bounded","input":20,"scripts":3,"attemptsMs":[0,255,605],"peakEvents":2,"pending":0,"ok":20,"maxActive":2,"identityReadyMs":725,"loaderEntries":0}],"burst":[{"policy":"retryOnly","input":1000,"scripts":3,"attemptsMs":[0,255,605],"peakEvents":1,"pending":0,"notReady":73,"ok":927,"maxActive":1,"identityReadyMs":725,"loaderEntries":0},{"policy":"bounded","input":1000,"scripts":3,"attemptsMs":[0,255,605],"peakEvents":64,"pending":0,"overflow":9,"ok":991,"maxActive":4,"identityReadyMs":725,"loaderEntries":0}],"late":[{"policy":"bounded","input":20,"scripts":3,"attemptsMs":[0,255,605],"peakEvents":2,"pending":0,"unavailable":20,"maxActive":0,"identityReadyMs":null,"loaderEntries":0}],"healthy":[{"policy":"loadFirst","input":20,"scripts":1,"attemptsMs":[0],"peakEvents":0,"pending":0,"notReady":1,"ok":19,"maxActive":1,"identityReadyMs":120,"loaderEntries":0},{"policy":"bounded","input":20,"scripts":1,"attemptsMs":[0],"peakEvents":1,"pending":0,"ok":20,"maxActive":1,"identityReadyMs":120,"loaderEntries":0}]},"fleets":[{"size":1000,"jitter":false,"binMs":25,"initial":1000,"retries":2000,"peak":1000,"bins":[[275,1000],[750,1000]]},{"size":1000,"jitter":true,"binMs":25,"initial":1000,"retries":2000,"peak":202,"bins":[[225,196],[250,199],[275,202],[300,201],[325,202],[575,14],[600,27],[625,50],[650,71],[675,87],[700,100],[725,99],[750,98],[775,102],[800,101],[825,88],[850,73],[875,49],[900,28],[925,13]]}],"historyRuns":[{"op":"pushState","copies":1,"original":1,"guarded":1},{"op":"pushState","copies":2,"original":2,"guarded":1},{"op":"pushState","copies":3,"original":3,"guarded":1},{"op":"replaceState","copies":1,"original":1,"guarded":1},{"op":"replaceState","copies":2,"original":2,"guarded":1},{"op":"replaceState","copies":3,"original":3,"guarded":1}]}


const eq=(a,b)=>JSON.stringify(a)===JSON.stringify(b)
async function compute(mode,ms){
 if(mode==='recovery'){
  const rows=[await sweep(1000,'short',ms),await sweep(1000,'spread',ms)]
  const ok=eq(rows.map(({times,...rest})=>rest),data.profiles.filter(x=>x.downUntil===ms))
  return {mode,ms,rows,ok}
 }
 if(mode==='pressure'){
  const rows=[]
  for(const name of ['direct','loadFirst','bounded']){
    const a=await simulate(name)
    rows.push({policy:name,input:a.count,scripts:a.attempts.length,attemptsMs:a.attempts.slice(0,4),peakEvents:a.peak,pending:a.pending,...a.outcomes,maxActive:a.maxActive,identityReadyMs:a.called.find(x=>x[1]==='identified')?.[0]??null,loaderEntries:a.loaderEntries})
  }
  return {mode,rows,ok:eq(rows,data.runs.outage)}
 }
 const rows=[await fleet(1000,false),await fleet(1000,true)]
 return {mode,rows,ok:eq(rows,data.fleets)}
}
if(typeof window==='undefined'){
 self.onmessage=async e=>{
  try{ self.postMessage(await compute(e.data.mode,e.data.ms)) }
  catch(err){self.postMessage({error:true})}
 }
}else {
 window.runStudy=compute
 // A separate DOM contract check. The detached document cannot run scripts.
 window.checkLoaderContract=async function checkLoaderContract(){
   const doc=document.implementation.createHTMLDocument('Loader test')
   const state={USERFLOWJS_ENV_VARS:{USERFLOWJS_ES2020_URL:'about:blank',USERFLOWJS_LEGACY_URL:'about:blank'}}
   const warnings=[]
   const sdk=loadOriginal(state,doc,navigator,CustomEvent,{warn:value=>warnings.push(value)})
   function expect(pass){if(!pass)throw Error('Unexpected loader behavior')}
   const scripts=()=>doc.head.querySelectorAll('script')
   const initial=sdk.load()
   const failed=initial.then(()=>false,err=>err.message==='Could not load Userflow.js')
   void sdk.track('invite_opened')
   expect(sdk.load()===initial && scripts().length===1)
   scripts()[0].dispatchEvent(new Event('error'))
   expect(await failed)
   expect(warnings.length===1 && scripts().length===0 && state.USERFLOWJS_QUEUE.length===1)
   const retry=sdk.load()
   expect(retry!==initial && sdk.load()===retry && scripts().length===1)
   scripts()[0].dispatchEvent(new Event('load'))
   await retry
   expect(sdk.load()===retry)
   return 'Browser check passed. One shared load, one event still queued after error, one explicit retry.'
 }
}
})()
